import { en } from "@/content/messages.en";
import { AquaScreen, aquaScreens } from "./AquaScreen";
import { isClientCaseStudy, publicRoutes } from "@/content/public-routes";
import { PublicLink, useLocalizedCopy, usePublicLocale } from "@/content/i18n";
import { lazy, Suspense, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Droplets,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import ResponsiveShowcaseImage from "@/components/ResponsiveShowcaseImage";
import {
  Dialog,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  enterpriseCaseStudies,
  type EnterpriseCaseStudy,
} from "@/content/enterprise";
import "./case-studies.css";

const CaseStudyDialog = lazy(() => import("./CaseStudyDialog"));

type ProjectPresentation = {
  name: string;
  discipline: string;
  headline: string;
  description: string;
  outcome: string;
  category: string;
};

const presentation: Record<string, ProjectPresentation> = {
  "20hecto": {
    name: en.text20hecto,
    discipline: en.healthtechWebMobile,
    headline: en.personalHealthAMoreConnected,
    description:
      en.mealPhotoLoggingMetabolicInsights,
    outcome: en.youDecideWhatYouShare,
    category: en.digitalProducts,
  },
  guardian: {
    name: en.hopstecGuardian,
    discipline: en.cybersecurityAppliedAi,
    headline: en.fromIsolatedSignalsToConnected,
    description:
      en.threeAiAssistedAgentsOne,
    outcome: en.traceableInvestigationsWithPersistentContext,
    category: en.digitalProducts,
  },
  "hopstec-aqua": {
    name: en.hopstecAquaHa100,
    discipline: en.connectedHardwareIot,
    headline: en.everyDropInThePicture,
    description:
      en.fromAPhysicalSensorTo,
    outcome: en.hardwareFirmwareAndCloudBuilt,
    category: en.connectedSystems,
  },
  talaria: {
    name: en.talaria,
    discipline: en.industrialOperationsAutomation,
    headline: en.complexLogisticsOneClearView,
    description:
      en.aCentralWorkspaceConnectingShipments,
    outcome: en.aSingleSourceOfTruth,
    category: en.internalPlatforms,
  },
  prestige: {
    name: en.prestigeHopsvoir,
    discipline: en.customerAppOperationsPlatform,
    headline: en.frontOfHouseMeetsOperational,
    description:
      en.aPremiumBookingExperienceFor,
    outcome: en.theCustomerJourneyAndDaily,
    category: en.digitalProducts,
  },
};

const projectOrder = [
  "20hecto",
  "guardian",
  "hopstec-aqua",
  "talaria",
  "prestige",
];
const projects = [...enterpriseCaseStudies.items].sort(
  (a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id)
);
const filters = [
  en.allWork,
  en.digitalProducts,
  en.connectedSystems,
  en.internalPlatforms,
];



function HealthVisual() {
  const { t } = usePublicLocale();
  return (
    <div
      className="work-health-art"
      aria-label={t("text20hectoMobileAppScreensShowing")}
      role="img"
    >
      <div className="work-health-wordmark">{t("text20hecto")}<span>{t("nutritionAndMetabolicWellness")}</span>
      </div>
      <div className="work-health-orbit" />
      <div className="work-health-caption">{t("metabolicHealth")}<br />{t("madePersonal")}</div>
      <div className="work-real-device work-real-device-health-secondary">
        <ResponsiveShowcaseImage src="/showcase/real/20hecto-sign-in.jpeg" alt="" loading="lazy" />
      </div>
      <div className="work-real-device work-real-device-health-primary">
        <ResponsiveShowcaseImage
          src="/showcase/real/20hecto-metabolic-score.jpeg"
          alt=""
          loading="lazy"
        />
      </div>
      <div className="work-platform-note">
        <span>{t("live")}</span>
        <strong>{t("iosGooglePlay")}</strong>
      </div>
      <span className="work-art-footnote">{t("realProductIosAndroid")}</span>
    </div>
  );
}

function GuardianVisual() {
  const { t } = usePublicLocale();
  return (
    <div
      className="work-guardian-art"
      role="img"
      aria-label={t("realHopstecGuardianScreensIntroducing")}
    >
      <div className="work-art-topline">
        <span>
          <ShieldCheck size={16} />{t("hopstecGuardian207")}</span>
        <span>{t("cybersecurity")}</span>
      </div>
      <div className="work-guardian-screen work-guardian-screen-agents">
        <ResponsiveShowcaseImage
          src="/showcase/real/guardian-agent-team.jpeg"
          alt=""
          loading="lazy"
        />
      </div>
      <div className="work-guardian-screen work-guardian-screen-home">
        <ResponsiveShowcaseImage src="/showcase/real/guardian-home.jpeg" alt="" loading="lazy" />
      </div>
      <div className="work-security-caption">
        <span>{t("orionVegaAtlasIris")}</span>
        <strong>{t("meetTheAgentsOnDuty")}</strong>
      </div>
      <span className="work-art-footnote">{t("realProductAgentWorkspace")}</span>
    </div>
  );
}

function PrestigeVisual() {
  const { t } = usePublicLocale();
  return (
    <div
      className="work-prestige-art"
      role="img"
      aria-label={t("realPrestigeCustomerBookingAnd")}
    >
      <div className="work-art-topline">
        <span>
          <Activity size={16} />{t("prestigeHopsvoir213")}</span>
        <span>{t("customerOperations")}</span>
      </div>
      <div className="work-prestige-screen work-prestige-screen-customer">
        <ResponsiveShowcaseImage
          src="/showcase/real/prestige-customer-booking.jpeg"
          alt=""
          loading="lazy"
        />
        <span>{t("prestigeCustomer")}</span>
      </div>
      <div className="work-prestige-screen work-prestige-screen-ops">
        <ResponsiveShowcaseImage
          src="/showcase/real/hopsvoir-live-queue.jpeg"
          alt=""
          loading="lazy"
        />
        <span>{t("hopsvoirOperations")}</span>
      </div>
      <span className="work-art-footnote">{t("oneServiceTwoExperiences")}</span>
    </div>
  );
}

function ProjectVisual({ study }: { study: EnterpriseCaseStudy }) {
  const { t } = usePublicLocale();
  if (study.id === "20hecto") return <HealthVisual />;
  if (study.id === "guardian") return <GuardianVisual />;
  if (study.id === "prestige") return <PrestigeVisual />;
  if (study.id === "hopstec-aqua")
    return (
      <div className="work-aqua-art" role="img" aria-label={study.imageAlt}>
        <div className="work-art-topline">
          <span>
            <Droplets size={17} />{t("hopstecAqua")}</span>
          <span>{t("ha100")}</span>
        </div>
        <div className="work-water-orbit" aria-hidden="true" />
        <div className="work-aqua-label">
          <Droplets size={30} strokeWidth={1.2} />
          <strong>{t("physical")}<br />{t("digital")}<br />{t("connected")}</strong>
          <span>{t("esp32MqttCloud")}</span>
        </div>
        <div className="work-aqua-phone work-aqua-phone--rear">
          <AquaScreen screen={aquaScreens.alerts} sizes="160px" decorative />
        </div>
        <div className="work-aqua-phone">
          <AquaScreen screen={aquaScreens.dashboard} sizes="207px" decorative />
        </div>
        <span className="work-art-footnote">{t("connectedDeviceLiveDashboard")}</span>
      </div>
    );
  return (
    <div className={`work-browser-art work-browser-art-${study.id}`}>
      <div className="work-art-topline">
        <span>
          {study.id === "talaria" ? (
            <Workflow size={16} />
          ) : (
            <Activity size={16} />
          )}
          {presentation[study.id].name}
        </span>
        <span>
          {study.id === "talaria"
            ? t("operationsInSync")
            : t("capeTownSouthAfrica")}
        </span>
      </div>
      <div className="work-browser-window">
        <div className="work-browser-chrome" aria-hidden="true">
          <span>
            <i />
            <i />
            <i />
          </span>
          <span>{study.deployment}</span>
          <ArrowUpRight size={12} />
        </div>
        <ResponsiveShowcaseImage
          src={study.image}
          alt={study.imageAlt}
          sizes="(min-width: 768px) 600px, 90vw"
          loading="lazy"
        />
      </div>
      <span className="work-art-footnote">
        {study.id === "talaria"
          ? "SHIPMENTS / INVENTORY / AUTOMATION"
          : "BOOKINGS / CUSTOMERS / OPERATIONS"}
      </span>
    </div>
  );
}

function ProjectCard({ study: source }: { study: EnterpriseCaseStudy }) {
  const { t, format } = usePublicLocale();
  const study = useLocalizedCopy(source);
  const project = useLocalizedCopy(presentation[study.id]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const number = String(projectOrder.indexOf(study.id) + 1).padStart(2, "0");
  const primaryVisitLabel =
    format("visitName", { name: study.id === "prestige" ? "Prestige" : project.name });
  return (
    <article
      className={`work-project work-project-${study.id}`}
      aria-labelledby={`work-title-${study.id}`}
    >
      <div className="work-project-visual">
        <ProjectVisual study={study} />
      </div>
      <div className="work-project-copy">
        <div className="work-project-eyebrow">
          <span>{project.discipline}</span>
          <span>{number} / 05</span>
        </div>
        <h3 id={`work-title-${study.id}`}>{project.name}</h3>
        <p className="work-project-headline">{project.headline}</p>
        <p className="work-project-description">{project.description}</p>
        <div className="work-project-outcome">
          <span />
          <p>{project.outcome}</p>
        </div>
        <div className="work-project-actions">
          <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
            <DialogTrigger asChild>
              <button
                className="work-case-button"
                aria-label={format("exploreNameCaseStudy", { name: project.name })}
              >{t("exploreCaseStudy")}<ArrowRight size={17} />
              </button>
            </DialogTrigger>
            {detailsOpen && (
              <Suspense fallback={null}>
                <CaseStudyDialog study={study} number={number} discipline={project.discipline}
                  disciplineName={project.name} primaryVisitLabel={primaryVisitLabel} />
              </Suspense>
            )}
          </Dialog>
          {study.url ? (
            <div className="work-project-links">
              <a
                className="work-visit-link"
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={format("labelOpensInANew", { label: primaryVisitLabel })}
                title={primaryVisitLabel}
              >
                <ArrowUpRight size={21} />
              </a>
              {study.relatedLinks?.map(link => (
                <a
                  key={link.url}
                  className="work-visit-link work-visit-link-related"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={format("labelOpensInANew", { label: link.label })}
                  title={link.label}
                >
                  <ArrowUpRight size={21} />
                </a>
              ))}
            </div>
          ) : (
            <span className="work-private-label">{t("internalPlatform")}</span>
          )}
        </div>
        {isClientCaseStudy(study.id) && (
          <PublicLink
            href={publicRoutes[study.id].en}
            className="mt-4 inline-flex w-fit items-center gap-2 text-sm text-slate-300 hover:text-white"
          >
            {t("caseStudyReadFull")}<ArrowUpRight size={14} aria-hidden="true" />
          </PublicLink>
        )}
      </div>
    </article>
  );
}

export default function CaseStudiesSection() {
  const { t, format } = usePublicLocale();
  const [activeFilter, setActiveFilter] = useState<string>(en.allWork);
  const localizedFilters = useLocalizedCopy(filters);
  const localizedIntro = useLocalizedCopy(enterpriseCaseStudies.intro);
  const localizedActiveFilter = useLocalizedCopy(activeFilter);
  const visibleProjects = projects.filter(
    study =>
      activeFilter === en.allWork ||
      presentation[study.id].category === activeFilter
  );
  return (
    <section
      id="case-studies"
      className="work-section"
      aria-labelledby="work-heading"
    >
      <div className="work-container">
        <div className="work-section-kicker">
          <span>
            <i />{t("theHopstecCollection")}</span>
          <span>{t("designedEngineeredShipped")}</span>
        </div>
        <div className="work-heading-row">
          <h2 id="work-heading">{t("builtToMake")}<br />{t("a")}<em>{t("difference")}</em>
          </h2>
          <div>
            <p>{localizedIntro}</p>
            <a href="#work-gallery">{t("discoverTheWork")}<ArrowDown size={16} />
            </a>
          </div>
        </div>
        <div className="work-gallery-toolbar" id="work-gallery">
          <div
            className="work-filters"
            role="group"
            aria-label={t("filterProjects")}
          >
            {filters.map((filter, index) => (
              <button
                key={filter}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {localizedFilters[index]}
                <span>
                  {String(
                    filter === en.allWork
                      ? projects.length
                      : projects.filter(
                          study => presentation[study.id].category === filter
                        ).length
                  ).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
          <span className="work-gallery-label">{t("selectedWork240")}</span>
        </div>
        <p className="sr-only" aria-live="polite">
          {format(activeFilter === en.allWork ? "countProjectsShown" : "countProjectsShownInFilter", { count: visibleProjects.length, filter: localizedActiveFilter })}
        </p>
        <div className="work-project-grid">
          {visibleProjects.map(study => (
            <ProjectCard key={study.id} study={study} />
          ))}
        </div>
        <div className="work-closing">
          <div>
            <span>{t("yourNextChapter")}</span>
            <p>{t("somethingAmbitiousInMind")}</p>
          </div>
          <PublicLink href="/contact">{t("letSBuildItTogether")}<ArrowUpRight size={20} />
          </PublicLink>
        </div>
      </div>
    </section>
  );
}
