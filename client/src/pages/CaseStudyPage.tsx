import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import ResponsiveShowcaseImage from "@/components/ResponsiveShowcaseImage";
import { Button } from "@/components/ui/button";
import { getClientCaseStudy, prestigeClientQuote } from "@/content/client-case-studies";
import { PublicLink, useLocalizedCopy, usePublicLocale } from "@/content/i18n";
import { isClientCaseStudy, publicRoutes } from "@/content/public-routes";
import "@/components/enterprise/page-surface.css";

export default function CaseStudyPage() {
  const { id, t, format, locale } = usePublicLocale();
  const source = isClientCaseStudy(id) ? getClientCaseStudy(id) : undefined;
  const study = useLocalizedCopy(source);
  const quote = useLocalizedCopy(prestigeClientQuote);
  if (!study) return null;

  const { project } = study;
  const isPrestige = id === "prestige";
  const otherStudy = isPrestige ? "talaria" : "prestige";
  const projectLinks = [...(project.relatedLinks ?? [])];
  if (project.url) {
    projectLinks.unshift({
      label: format("visitName", { name: isPrestige ? "Prestige" : study.name }),
      url: project.url,
    });
  }

  return (
    <PageLayout>
      <article className="page-surface">
        <header className="page-surface-hero">
          <div className="page-surface-container grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-end">
            <div>
              <PublicLink href="/#case-studies" className="page-surface-kicker hover:text-white">
                <i aria-hidden="true" />
                {t("caseStudies")}<span aria-hidden="true">/</span>{study.name}
              </PublicLink>
              <h1 className="page-surface-title max-w-2xl">{study.title}</h1>
              <p className="page-surface-lede">{project.summary}</p>
            </div>

            <aside className="page-surface-panel">
              <h2 className="page-surface-panel-title">{t("caseStudyProjectDetails")}</h2>
              <dl className="mt-5 grid gap-4 text-sm">
                <div>
                  <dt className="font-medium text-slate-100">{t("caseStudyDelivery")}</dt>
                  <dd className="mt-1 leading-6 text-slate-300">{study.delivery}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-100">{t("technology")}</dt>
                  <dd className="mt-1 leading-6 text-slate-300">{project.techStack}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </header>

        <div className="page-surface-container grid gap-12 py-14 md:py-18 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-8">
            {project.details.slice(0, 2).map(detail => (
              <section key={detail.heading}>
                <h2 className="text-2xl font-semibold text-white">{detail.heading}</h2>
                <p className="mt-3 leading-7 text-slate-300">{detail.body}</p>
              </section>
            ))}
            <section>
              <h2 className="text-2xl font-semibold text-white">{t("caseStudyEngineering")}</h2>
              <p className="mt-3 leading-7 text-slate-300">{study.decision}</p>
            </section>
            {project.details.slice(2).map(detail => (
              <section key={detail.heading}>
                <h2 className="text-2xl font-semibold text-white">{detail.heading}</h2>
                <p className="mt-3 leading-7 text-slate-300">{detail.body}</p>
              </section>
            ))}
          </div>

          <div>
            {isPrestige ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                <figure>
                  <ResponsiveShowcaseImage
                    src={project.image}
                    alt={project.imageAlt}
                    sizes="(max-width: 640px) 45vw, 270px"
                    className="aspect-[1/1.82] w-full rounded-2xl border-4 border-slate-800 object-cover object-top shadow-xl"
                    loading="lazy"
                  />
                  <figcaption className="mt-3 text-sm text-slate-300">{t("prestigeCustomerExperience")}</figcaption>
                </figure>
                <figure>
                  <ResponsiveShowcaseImage
                    src="/showcase/real/hopsvoir-live-queue.jpeg"
                    alt={t("hopsvoirLiveCarWashOperations")}
                    sizes="(max-width: 640px) 45vw, 270px"
                    className="aspect-[1/1.82] w-full rounded-2xl border-4 border-slate-800 object-cover object-top shadow-xl"
                    loading="lazy"
                  />
                  <figcaption className="mt-3 text-sm text-slate-300">{t("hopsvoirLiveOperations")}</figcaption>
                </figure>
              </div>
            ) : (
              <figure>
                <ResponsiveShowcaseImage
                  src={project.image}
                  alt={project.imageAlt}
                  sizes="(max-width: 1024px) 92vw, 540px"
                  className="w-full rounded-2xl border border-white/15 shadow-xl"
                  loading="lazy"
                />
                <figcaption className="mt-3 text-sm text-slate-300">{project.imageAlt}</figcaption>
              </figure>
            )}
          </div>
        </div>

        <section className="border-y border-white/10 bg-slate-900/35 py-12 md:py-16">
          <div className="page-surface-container">
            <h2 className="page-surface-section-title">{t("caseStudyWorkflow")}</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {study.workflow.map(step => (
                <li key={step.title} className="page-surface-panel">
                  <h3 className="page-surface-panel-title">{step.title}</h3>
                  <p className="text-sm leading-6 text-slate-300">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {isPrestige && quote?.kind === "quote" && (
          <figure className="page-surface-container py-12">
            {locale === "fr" && <p className="mb-3 text-sm text-slate-300">{t("clientVoice")}</p>}
            <blockquote className="max-w-3xl border-l-2 border-[var(--hopstec-teal)] pl-6 text-lg leading-8 text-slate-100">
              <p>{quote.quote}</p>
            </blockquote>
            <figcaption className="mt-4 pl-6 text-sm text-slate-400">
              {quote.name}, {quote.role}, {quote.company}
            </figcaption>
          </figure>
        )}

        <div className="page-surface-container flex flex-wrap items-center gap-x-6 gap-y-4 py-12">
          <Button asChild size="lg" className="bg-[var(--hopstec-teal)] text-slate-950 hover:bg-[var(--hopstec-teal)]/90">
            <PublicLink href="/contact">{t("caseStudyDiscuss")}<ArrowRight size={17} aria-hidden="true" /></PublicLink>
          </Button>
          <PublicLink href={publicRoutes[otherStudy].en} className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
            {t("caseStudyReadNext")}<ArrowRight size={16} aria-hidden="true" />
          </PublicLink>
          {projectLinks.map(link => (
            <a key={link.url} href={link.url} className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
              {link.label}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </article>
    </PageLayout>
  );
}
