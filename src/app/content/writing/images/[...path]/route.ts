import { readFile } from "node:fs/promises";
import path from "node:path";

const imagesDirectory = path.join(
  process.cwd(),
  "content",
  "writing",
  "images",
);

const imageContentTypes: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

type ImageRouteProps = {
  params: Promise<{ path: string[] }>;
};

export async function GET(_request: Request, { params }: ImageRouteProps) {
  const { path: segments } = await params;

  if (
    !segments ||
    segments.length === 0 ||
    segments.some(
      (segment) =>
        !segment ||
        segment.startsWith(".") ||
        segment.includes("/") ||
        segment.includes("\\"),
    )
  ) {
    return notFoundResponse();
  }

  const filePath = path.join(imagesDirectory, ...segments);
  const relativePath = path.relative(imagesDirectory, filePath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    return notFoundResponse();
  }

  const contentType = imageContentTypes[path.extname(filePath).toLowerCase()];

  if (!contentType) {
    return notFoundResponse();
  }

  try {
    const file = await readFile(filePath);

    return new Response(file, {
      headers: {
        "Cache-Control": "public, max-age=86400",
        "Content-Length": String(file.byteLength),
        "Content-Type": contentType,
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return notFoundResponse();
  }
}

function notFoundResponse() {
  return new Response("Not found", { status: 404 });
}
