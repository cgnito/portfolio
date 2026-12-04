import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { navigation } from "@/data/navigation";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 sm:py-5">
          <Link
            href="/"
            className="font-serif text-2xl leading-none tracking-tight"
          >
            ayo<span className="text-accent">.</span>
          </Link>
          <nav aria-label="Primary">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </PageContainer>
    </header>
  );
}
