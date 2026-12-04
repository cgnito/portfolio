import { PageContainer } from "@/components/page-container";
import { footer } from "@/data/footer";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <PageContainer>
        <div className="py-8">
          <p className="font-serif text-xl leading-tight text-foreground sm:text-2xl">
            {footer.name}
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
