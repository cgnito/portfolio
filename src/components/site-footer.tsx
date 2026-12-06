import { PageContainer } from "@/components/page-container";
import { SocialLinks } from "@/components/social-links";
import { YamiMark } from "@/components/yami-mark";
import { footer } from "@/data/footer";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <PageContainer>
        <div className="flex flex-col items-center gap-3 py-10 text-center sm:gap-4 sm:py-14">
          <YamiMark label={footer.yami.label} meaning={footer.yami.meaning} />
          <p className="font-serif text-base leading-none text-foreground/80">
            {footer.name}
          </p>
          <SocialLinks className="mt-2 justify-center sm:mt-3" />
        </div>
      </PageContainer>
    </footer>
  );
}
