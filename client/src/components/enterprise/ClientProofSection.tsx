import { ArrowRight } from "lucide-react";
import { PublicLink, usePublicLocale } from "@/content/i18n";
import { publicRoutes } from "@/content/public-routes";

export default function ClientProofSection() {
  const { t } = usePublicLocale();

  return (
    <section
      aria-labelledby="client-proof-heading"
      className="border-y border-white/10 bg-slate-950"
    >
      <div className="container mx-auto grid gap-5 px-4 py-8 sm:px-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
        <div>
          <h2 id="client-proof-heading" className="text-xl font-semibold text-slate-100">
            {t("talariaCaseTitle")}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            {t("builtForAPhotonicIntegrated")}
          </p>
        </div>
        <PublicLink
          href={publicRoutes.talaria.en}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[var(--hopstec-teal)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {t("caseStudyReadTalaria")}
          <ArrowRight size={17} aria-hidden="true" />
        </PublicLink>
      </div>
    </section>
  );
}
