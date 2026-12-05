
---
title: "Building a Constrained Decoder from Scratch"
description: "An exploration of token-level constrained decoding, finite automata, incremental JSON parsing, and what I learned building TCD."
date: "2026-12-05"
published: true
externalUrl: "https://medium.com/@ayoseed/building-a-constrained-decoder-from-scratch-b435ff01820c"
---

![Building a Constrained Decoder from Scratch](/content/writing/images/tcd-image.webp)

Language models are surprisingly good at producing structured data. Ask one to return a JSON object, describe the fields it should contain, and it will usually give you something that looks reasonable.

But looking reasonable and being valid are two different things.

A model might wrap its response in Markdown code fences, return a string where an integer is expected, include a field that isn't allowed by the schema, or simply produce malformed JSON. You can try to prevent this with more detailed prompts, or validate the response afterward and ask the model to try again.

I wanted to understand what happens when you move that responsibility from the prompt into the generation process itself.

That curiosity led me to build **TCD (Tiny Constrained Decoder)**, a small Python implementation of token-level constrained decoding. It supports regex-based constraints and a subset of JSON Schema, controlling which tokens a language model is allowed to generate. The source code is available on [GitHub](https://github.com/cgnito/tcd).

Building it taught me quite a bit about finite automata, incremental parsing, tokenizers, autoregressive generation, and performance optimisation. More importantly, it exposed a distinction I hadn't fully appreciated before building the system:

**Ensuring that every next token is valid does not necessarily ensure that the model can produce a valid complete output.**

This article walks through how TCD works, the problems I encountered while implementing it, and what a small benchmark revealed about its strengths and limitations.

## The problem with asking nicely

Consider asking a language model to return an object with this schema:

```json
{
  "type": "object",
  "properties": {
    "name": {"type": "string"},
    "age": {"type": "integer"}
  },
  "required": ["name", "age"],
  "additionalProperties": false
}
```

A prompt might say:

> Return a JSON object containing a person's name and age. Return JSON only. Do not include explanations or Markdown formatting.

The model might return:

```json
{
  "name": "Ada Lovelace",
  "age": 36
}
```

That's valid. But it might also return:

```text
Here is the requested JSON:
```

```json
{
  "name": "Ada Lovelace",
  "age": "36"
}
```

The second response has two problems: it contains extra text, and age is a string rather than an integer.

The prompt communicates what we want, but it doesn't enforce it.

One common approach is to validate the generated response and retry if it fails. This can improve the result, but it introduces additional model calls, latency, and token consumption. It also doesn't prevent the model from producing invalid output in the first place.

I wanted to explore a different approach: instead of asking the model to produce valid output, make invalid next tokens unavailable to it.

## Constraining the next token

Language models generate text autoregressively. At each step, the model receives the preceding context and produces a probability distribution over its vocabulary.

For a vocabulary of `V` tokens, the model produces a vector of logits:

`z = [z₁, z₂, ..., zᵥ]`

These logits are converted into probabilities, usually through softmax:

`P(tokenᵢ) = exp(zᵢ) / Σⱼ exp(zⱼ)`

A token is then sampled from that distribution and appended to the sequence. The process repeats.

Constrained decoding changes what happens between receiving the logits and sampling the next token.

Suppose we have a constraint that tells us which tokens are valid in the current state. We can construct a mask:

- Valid tokens receive a mask value of zero.
- Invalid tokens receive negative infinity.

The mask is added to the model's logits:

```python
mask = torch.full_like(next_logits, float("-inf"))
mask[allowed_token_ids] = 0

next_logits = next_logits + mask
```

After softmax, tokens with negative-infinity logits have zero probability. They cannot be sampled.

The model still determines which valid token is most likely. The constraint simply removes choices that are not allowed.

This is the central mechanism behind TCD.

The interesting part is deciding which tokens are valid. To do that, I needed a representation of the constraint that could be updated as generation progressed.

I started with regular expressions.

## From regular expressions to finite automata

A regular expression describes a language: a set of strings that match a particular pattern.

For example:

```text
yes|no
```

describes a language containing two possible strings: `yes` and `no`.

I needed a way to determine, at any point during generation, which characters could legally come next.

Finite automata provide a natural solution.

A deterministic finite automaton (DFA) consists of:

- A set of states.
- An initial state.
- A set of accepting states.
- Transitions between states based on input symbols.

The DFA reads a string one character at a time. Each character moves it from one state to another. If it finishes in an accepting state, the string is accepted.

For TCD, I implemented a small regular-expression compiler using two stages:

1. Convert the regular expression into a nondeterministic finite automaton (NFA).
2. Convert the NFA into a DFA using subset construction.

### Building the NFA

The implementation uses Thompson's construction.

Rather than constructing a large automaton all at once, it builds small fragments and combines them.

A literal character gets a start state and an accepting state connected by a transition:

```text
(start) -- a --> (accept)
```

Concatenation connects two fragments using an epsilon transition. Alternation introduces branching, while the Kleene star introduces the transitions needed for zero-or-more repetitions.

For example, `a|b` can be represented conceptually as:

```text
             -- a --
            /       \
(start) ---           ---> (accept)
            \       /
             -- b --
```

An epsilon transition allows the automaton to move between states without consuming an input character.

### Converting the NFA into a DFA

An NFA can have multiple possible active states after consuming a character. A DFA avoids that by treating a set of NFA states as a single state.

This is the idea behind subset construction.

Starting with the epsilon closure of the NFA's initial state, the algorithm computes the reachable sets of states for each input symbol. Each unique set becomes a DFA state.

The resulting DFA gives me exactly what the regex constraint needs: the valid next characters from its current state.

For `yes|no`, after consuming `y`, the only valid next character is `e`. After `ye`, it is `s`.

The regex constraint can use these transitions to filter the model's vocabulary.

There is an important limitation in my implementation: the supported grammar is deliberately small. It includes literals, concatenation, alternation, grouping, and `*`, but not character classes, `+`, `?`, anchors, or full PCRE semantics.

That was enough to explore the underlying mechanism without attempting to implement an entire regex engine.

## JSON is more than a regular expression

Regex constraints were a useful starting point, but JSON Schema introduced a different problem.

Consider this schema:

```json
{
  "type": "object",
  "properties": {
    "name": {"type": "string"},
    "age": {
      "type": "integer",
      "minimum": 0
    }
  },
  "required": ["name", "age"],
  "additionalProperties": false
}
```

A regular expression could describe some JSON structures, but enforcing the relationships in this schema is much more involved.

The parser needs to understand whether it is currently reading an object key, a string value, an integer, an array, or something else. It also needs to remember which object properties have already appeared and which are required.

I implemented an incremental JSON parser with schema enforcement.

### An incremental parser

An ordinary parser typically receives a complete document and attempts to parse it.

TCD's parser must work with incomplete input because generation happens one token at a time.

At any point, the input might end in the middle of:

- A string.
- An escape sequence.
- A Unicode escape.
- A number.
- A literal such as `true`.
- An object or array.

The parser therefore maintains state between calls.

Some of its internal state includes:

```python
_stack
_active_kind
_mode
_string_buffer
_number_buffer
_literal
_root_complete
```

The stack stores the current object and array contexts. The mode indicates what the parser is currently consuming, while the buffers hold incomplete values.

For example, after receiving:

```text
{"name": "Ada
```

the parser knows that it is inside a string value belonging to the name property. It does not need the complete JSON document to determine that.

When another token arrives, the parser continues from that state.

### Compiling the schema

I also needed a representation of the schema that the parser could use efficiently.

Instead of repeatedly inspecting the original dictionary, TCD compiles the supported schema subset into schema nodes:

- `PrimitiveSchema` for strings, integers, booleans, and null.
- `ObjectSchema` for object properties and required fields.
- `ArraySchema` for array item schemas.

This makes it possible for the parser to know which schema applies to the value it is currently reading.

For example, when it encounters the age property, it knows that the value must be an integer and must satisfy the configured minimum.

The implementation supports nested objects and arrays, primitive enums, integer bounds, string lengths, required properties, and boolean `additionalProperties`.

It is not a complete JSON Schema implementation. Features such as `$ref`, floating-point numbers, `oneOf`, `pattern`, and array length constraints are outside its current scope. Unknown schema keywords are rejected rather than silently ignored.

## Checking candidate tokens safely

The parser needs to answer a question repeatedly:

**If I consume this token, will the resulting parser state still be valid?**

But checking a candidate must not modify the actual parser state. The decoder may test thousands of candidate tokens before choosing one.

TCD handles this by testing candidates on a copy of the parser state.

Conceptually:

```python
def can_consume(self, text):
    candidate = self._clone()
    try:
        for char in text:
            candidate._consume_char(char)
    except ValueError:
        return False
    return True
```

If the entire token can be consumed, the candidate is allowed. Otherwise, it is rejected.

When the model eventually selects a token, the parser commits that token to its real state.

This also handles an important tokenizer detail: a token does not necessarily represent one character.

A token might decode to several characters, including multiple JSON punctuation characters. It is not enough to check only its first character. The entire decoded token must be consumable.

The parser's candidate check is therefore atomic: if a multi-character token becomes invalid halfway through, the original parser state remains unchanged.

## Connecting the constraints to generation

With the DFA and JSON parser implemented, I needed to connect them to the model's generation loop.

I deliberately wrote my own autoregressive loop instead of relying on `model.generate()`. This gave me direct control over token masking, constraint state, EOS handling, and timing.

The high-level process looks like this:

```text
                 Prompt
                   |
                   v
               Tokenizer
                   |
                   v
              Model forward
                   |
                   v
             Next-token logits
                   |
                   v
          Constraint: valid tokens
                   |
                   v
             Build logit mask
                   |
                   v
           Apply mask to logits
                   |
                   v
             Softmax + sample
                   |
                   v
              Selected token
                   |
                   v
          Update constraint state
                   |
              Is it complete?
               /         \
             Yes          No
              |            |
              v            v
             Stop      Next model step
```

The constraint interface is intentionally small. It needs to support four operations:

```python
def bind(self, tokenizer): ...
def valid_token_ids(self) -> list[int]: ...
def consume_token(self, token_id: int) -> None: ...
def is_complete(self) -> bool: ...
```

The decoder does not need to know whether it is working with a regex or a JSON Schema. It only needs an object that implements this interface.

This is useful because the generation loop and the constraint implementations remain separate.

## Tokenizer-aware candidate filtering

One of the less obvious problems was that constraints operate on characters, while language models generate tokens.

A token might decode to:

```text
hello
```

or:

```text
": "
```

or even a sequence containing several structural characters.

I needed a way to map token IDs to their decoded text and avoid decoding the entire vocabulary repeatedly.

TCD builds a `TokenIndex` when a constraint is bound to a tokenizer. It decodes the vocabulary once, caches the token text, and groups tokens by their first decoded character.

This allows the constraint to narrow down the candidates before validating their complete text.

For a regex DFA, if only `a` and `b` are valid next characters, there is no reason to test tokens beginning with unrelated characters.

For JSON, the parser can sometimes provide an even narrower set of expected symbols, such as `{`, `}`, `:`, or a digit.

There are states where this optimisation is less effective. While reading ordinary string content, almost any character may be allowed, so the parser returns no restricted set of valid symbols. In that case, the token index has to consider all non-special vocabulary entries.

For the Qwen tokenizer used in my benchmark, that vocabulary contains roughly 151,665 tokens.

## The EOS problem

Another detail that took some investigation was end-of-sequence handling.

The tokenizer and the model's generation configuration do not necessarily expose the same EOS token IDs.

In my Qwen2.5–0.5B-Instruct setup, the tokenizer exposed EOS ID `151645`, while the model's generation configuration also included `151643`.

Initially, checking only the tokenizer's EOS ID meant that another configured EOS token could be missed.

I fixed this by collecting EOS IDs from both sources.

There is also a distinction between ordinary and constrained generation. In unconstrained generation, EOS is checked before decoding and appending the token, so the special token does not appear in the returned text.

In constrained generation, special tokens are excluded from the candidate vocabulary. This prevents them from leaking into generated JSON, but it also means the model cannot use EOS to stop. Generation ends when the constraint reports completion or when the token budget is exhausted.

That trade-off becomes important later.

## When optimisation becomes part of correctness

Getting the implementation to work was only part of the problem. Candidate validation happens repeatedly, and the vocabulary can contain a very large number of tokens.

A particularly expensive operation was copying parser state.

My initial implementation used `deepcopy()` when checking candidates. That was convenient, but it copied more than necessary, including references to the compiled schema tree.

Since candidate validation happens for many tokens at each generation step, this became an obvious place to investigate.

I replaced the general deep copy with a specialised `_clone()` method.

The new implementation:

- Creates a new parser state without calling its constructor.
- Copies the stack.
- Copies each stack frame.
- Copies mutable seen sets.
- Shares schema references.
- Copies the remaining scalar state.

The schema nodes are only read during normal parsing and candidate validation, so sharing them is safe under the implementation's current internal invariant that compiled schemas are not mutated.

There is a caveat: `ObjectSchema` is a frozen dataclass, but its `properties` field is still a mutable dictionary. The current parser does not mutate it, but external code could. So the schema tree is not deeply immutable.

I also added a specialised fast path for ordinary string content. If a candidate token contains no quote, backslash, or control character while the parser is inside a string, it can be accepted without cloning the parser.

These changes reduce unnecessary copying, but I did not run an isolated before-and-after benchmark for either optimisation. It would be inaccurate to claim a measured speedup.

More importantly, investigating the fast path revealed a deeper problem with the parser.

## A valid next token can lead to an invalid whole

This became the most interesting lesson from building TCD.

So far, I've described the constraint as checking whether a candidate token can be consumed from the current state.

But that question is not the same as asking whether the resulting state can eventually produce a complete valid document.

Consider this schema:

```json
{
  "type": "string",
  "maxLength": 3
}
```

Suppose the model has generated:

```text
"abc
```

The string currently has three characters. It can still be completed by generating a closing quote.

Now suppose the next token contains `d`.

The ordinary string fast path accepts it. The parser's buffer becomes:

```text
abcd
```

But the string is now longer than the schema allows.

When the parser eventually encounters the closing quote, it rejects it because the completed string violates `maxLength`.

The parser cannot delete the `d`. It cannot go back and choose another token. It can only continue generating.

The result is a state in which ordinary characters are still accepted, but no valid completion is possible.

The same problem appears with enums.

Consider:

```json
{
  "type": "string",
  "enum": ["cat"]
}
```

If the model generates `dog`, the parser accepts those ordinary characters as string content. But no amount of appending characters can turn the prefix `dog` into `cat`.

It can no longer complete a valid value.

There are similar cases with unknown object keys when `additionalProperties` is false, and with negative integers that cannot satisfy a positive minimum.

### Local validity versus global completion

These examples expose two different questions:

**Local validity:**

Can this token be consumed from the current state without immediately violating the parser's rules?

**Global completion:**

Does there exist some sequence of future tokens that can take the resulting state to a valid completed output?

TCD checks the first question. It does not currently solve the second.

This distinction is fundamental.

The decoder guarantees that every sampled token is individually consumable from the current constraint state. It does not guarantee that every sampled sequence can reach an accepting state.

A more advanced decoder could use lookahead, backtracking, prefix pruning, or a completion oracle to avoid entering states that have no valid continuation.

For example, the string parser could reject a prefix as soon as it exceeds `maxLength`, rather than waiting until the closing quote. It could also use a trie to reject enum prefixes that cannot match any permitted value.

Those improvements would catch some dead ends earlier. But a general completion guarantee is a harder problem than checking the next transition.

This is where TCD's central limitation comes from.

## Putting it to the test

After implementing the constraints and generation loop, I wanted to see how TCD compared with simply prompting a model to produce JSON.

I designed a small benchmark comparing three approaches:

| **Strategy** | **Description** |
| --- | --- |
| Normal prompting | Ask the model for JSON and validate the result |
| Validation and retry | Validate the result and retry up to three additional times if it fails |
| Constrained decoding | Use TCD to mask invalid next tokens during generation |

All three approaches used the same rendered chat prompts, model, temperature, and maximum token budget.

The experiment used `Qwen/Qwen2.5-0.5B-Instruct` on CPU, five tasks, and five runs per task per approach. That produced 75 observations.

The tasks ranged from simple objects with a few fields to nested objects and arrays.

The maximum generation budget was 100 new tokens.

You can find the full benchmark methodology, results, and analysis on [GitHub](https://github.com/cgnito/tcd).

### Strict validation results

I first evaluated the raw output. A response had to be valid JSON and satisfy its schema. Markdown fences counted as failures.

The results were:

| **Approach** | **Schema-valid outputs** | **Mean latency** |
| --- | ---: | ---: |
| Normal prompting | 7/25 (28%) | 9.21 s |
| Validation and retry | 10/25 (40%) | 25.12 s |
| TCD constrained | 19/25 (76%) | 27.86 s |

Under this strict evaluation, TCD performed considerably better.

The normal approach frequently returned JSON inside Markdown code fences. The retry approach reduced the number of failures, but still produced fenced outputs.

TCD produced no fenced outputs and no completed JSON documents that violated the schema.

However, six of its 25 runs did not complete. They reached the 100-token limit and returned truncated JSON.

All 19 constrained outputs that completed were schema-valid.

That's an important distinction: TCD did not produce six completed but malformed documents. Its six failures were incomplete outputs.

### The result changes when formatting is normalised

There was another question worth asking.

If the only problem with a response is that the model wrapped valid JSON in a Markdown code fence, should that count the same as producing incorrect JSON?

For the primary benchmark, I kept strict validation. But I also ran a separate post-hoc analysis that removed a single full-output Markdown JSON code fence, then parsed and validated the remaining content.

This was a sensitivity analysis, not a replacement for the original result.

The numbers changed:

| **Approach** | **Strict validity** | **After fence stripping** |
| --- | ---: | ---: |
| Normal prompting | 7/25 (28%) | 23/25 (92%) |
| Validation and retry | 10/25 (40%) | 24/25 (96%) |
| TCD constrained | 19/25 (76%) | 19/25 (76%) |

This changes how I interpret the benchmark.

Under strict validation, TCD has a clear advantage. But much of that advantage comes from preventing formatting and syntax failures.

Once the common Markdown wrapper is removed, the prompting baselines perform better in aggregate. Their remaining failures involve actual schema violations, such as a floating-point value where an integer was required, or a value outside a configured minimum.

TCD still has its six truncated outputs.

So the experiment does not demonstrate that constrained decoding is generally better at producing semantically correct data. It demonstrates that token-level masking can eliminate certain structural and formatting failures, while introducing a different bottleneck: completion.

## The cost of retries and constraints

Retrying improved strict validity from 7/25 to 10/25, but it required 48 additional attempts across the benchmark.

TCD did not need retries, but it was slower in this particular experiment:

- Normal prompting: 9.21 seconds mean latency.
- Validation and retry: 25.12 seconds.
- TCD: 27.86 seconds.

TCD also achieved a lower measured throughput of 1.53 tokens per second, compared with 3.90 for normal prompting and 4.45 for retry.

The candidate-validation operation was a significant part of the cost. Across the 25 constrained runs, time spent in `valid_token_ids()` totalled approximately 342.2 seconds, out of 696.5 seconds of constrained generation time.

That's roughly 53.5%.

This makes sense when considering what happens at each generation step: TCD may need to inspect a large number of candidate tokens, decode or retrieve their text, and test them against the current constraint state.

The experiment was small, so these numbers should be treated as descriptive rather than conclusive. It used one model, one CPU environment, five tasks, and five runs per task. It does not establish statistical significance or general performance across models.

Still, it gave me a useful picture of where the implementation succeeds and where it struggles.

## What I learned

Building TCD changed how I think about structured generation.

Before implementing it, I mostly thought of constrained decoding as a way to prevent invalid tokens from being generated.

That's part of the problem, but it is not the whole problem.

A constraint can reject an invalid transition without knowing whether an allowed transition leads to a state from which completion is possible. That difference matters when the parser is handling things like string enums, length limits, object properties, and numeric bounds.

The implementation also taught me that the interesting engineering work often sits around the central algorithm.

The regex-to-DFA conversion was relatively straightforward once I understood the automata involved. The more challenging parts were:

- Handling tokens that decode to multiple characters.
- Efficiently indexing a vocabulary with more than 150,000 tokens.
- Keeping candidate validation from mutating parser state.
- Avoiding unnecessary parser-state copies.
- Handling multiple EOS IDs correctly.
- Measuring constraint overhead separately from generation and validation.

There is still a lot I would like to improve.

The most important direction is completion-aware decoding. TCD needs a way to identify states that are locally valid but have no valid continuation. Prefix pruning for enum values, object keys, and string lengths would be a useful starting point.

I would also like to cache the token index across generation calls, expand the supported JSON Schema subset, improve regex syntax handling, and investigate more efficient parser-state management.

The benchmark could also be strengthened with more models, more tasks, more repetitions, and additional measurements.

TCD is not intended to replace established constrained-decoding systems, and it is not a production-ready JSON Schema implementation. It is a small project I built to understand what happens underneath structured generation.

And that was the most valuable part of the exercise.

## Explore the project

- **Source code:** [GitHub repository](https://github.com/cgnito/tcd)
- **Release:** TCD v0.1.0
- **Benchmarks:** [Methodology and results](https://github.com/cgnito/tcd/blob/main/docs/benchmarking.md)
- **Raw results:** [Benchmark records](https://github.com/cgnito/tcd/tree/main/benchmark/results/published)

You can also [find me on X](https://x.com/ayoseed).
