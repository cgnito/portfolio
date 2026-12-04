import { PageContainer } from "@/components/page-container";
import { SocialLinks } from "@/components/social-links";
import { footer } from "@/data/footer";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <PageContainer>
        <div className="flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-foreground">{footer.name}</p>
            <p className="mt-1">{footer.note}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <SocialLinks />
            <p className="font-mono text-xs">{footer.copyright}</p>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
