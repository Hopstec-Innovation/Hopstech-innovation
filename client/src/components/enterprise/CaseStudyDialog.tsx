import { ArrowUpRight } from "lucide-react";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PublicLink, useLocalizedCopy, usePublicLocale } from "@/content/i18n";
import { en } from "@/content/messages.en";
import { isClientCaseStudy, publicRoutes } from "@/content/public-routes";
import type { EnterpriseCaseStudy } from "@/content/enterprise";
import { getShowcaseDimensions } from "@/lib/showcase-images";
import { AquaScreen, aquaScreens } from "./AquaScreen";

type ProjectGalleryImage = { src: string; alt: string; label: string };

const projectGalleries: Partial<Record<string, ProjectGalleryImage[]>> = {
  "20hecto": [
    {
      src: "/showcase/real/20hecto-metabolic-score.jpeg",
      alt: en.text20hectoMobileDashboardShowingA,
      label: en.metabolicHealthDashboard,
    },
    {
      src: "/showcase/real/20hecto-sign-in.jpeg",
      alt: en.text20hectoMobileSignInScreen,
      label: en.secureMemberAccess,
    },
  ],
  guardian: [
    {
      src: "/showcase/real/guardian-home.jpeg",
      alt: en.hopstecGuardianIntroductionToThe,
      label: en.guardianOverview,
    },
    {
      src: "/showcase/real/guardian-agent-team.jpeg",
      alt: en.guardianAgentTeamOrionVega,
      label: en.theAgentTeam,
    },
    {
      src: "/showcase/real/guardian-orion.jpeg",
      alt: en.orionLeadOrchestratorCapabilities,
      label: en.orionOrchestration,
    },
    {
      src: "/showcase/real/guardian-vega-atlas.jpeg",
      alt: en.vegaPhishingAgentAndAtlas,
      label: en.vegaAtlas,
    },
    {
      src: "/showcase/real/guardian-iris-workflow.jpeg",
      alt: en.irisIdentityDefenceAgentAnd,
      label: en.irisMissionWorkflow,
    },
  ],
  prestige: [
    {
      src: "/showcase/real/prestige-customer-booking.jpeg",
      alt: en.prestigeCustomerCarWashBooking,
      label: en.prestigeCustomerExperience,
    },
    {
      src: "/showcase/real/hopsvoir-live-queue.jpeg",
      alt: en.hopsvoirLiveCarWashOperations,
      label: en.hopsvoirLiveOperations,
    },
    {
      src: "/showcase/real/hopsvoir-start-carwash.jpeg",
      alt: en.hopsvoirLicensePlateCaptureWorkflow,
      label: en.hopsvoirVehicleIntake,
    },
    {
      src: "/showcase/real/hopsvoir-revenue-overview.jpeg",
      alt: en.hopsvoirRevenueOverviewDashboard,
      label: en.hopsvoirRevenueOverview,
    },
    {
      src: "/showcase/real/hopsvoir-revenue-analytics.jpeg",
      alt: en.hopsvoirRevenueTrendAndService,
      label: en.hopsvoirAnalytics,
    },
    {
      src: "/showcase/real/hopsvoir-inventory.jpeg",
      alt: en.hopsvoirInventoryAndLowStock,
      label: en.hopsvoirInventory,
    },
  ],
};


type Props = {
  study: EnterpriseCaseStudy;
  number: string;
  discipline: string;
  disciplineName: string;
  primaryVisitLabel: string;
};

export default function CaseStudyDialog({ study, number, discipline, disciplineName, primaryVisitLabel }: Props) {
  const { t, format } = usePublicLocale();
  const screens = useLocalizedCopy(projectGalleries[study.id]);
  const isAqua = study.id === "hopstec-aqua";
  return (
    <DialogContent className="work-case-dialog sm:max-w-3xl">
              <div className="work-dialog-intro">
                <p className="work-dialog-eyebrow">{t("selectedWork")}{number} — {discipline}
                </p>
                <DialogTitle className="work-dialog-title">
                  {study.title}
                </DialogTitle>
                <DialogDescription className="work-dialog-description">
                  {study.summary}
                </DialogDescription>
              </div>
              <div className="work-dialog-specs">
                <div>
                  <span>{t("technology")}</span>
                  <p>{study.techStack}</p>
                </div>
                <div>
                  <span>{t("deployment")}</span>
                  <p>{study.deployment}</p>
                </div>
              </div>
              {(screens || isAqua) && (
                <div
                  className="work-dialog-gallery"
                  aria-label={format("nameProductScreens", { name: disciplineName })}
                >
                  {screens?.map(image => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.alt} loading="lazy" {...getShowcaseDimensions(image.src)} />
                      <figcaption>{image.label}</figcaption>
                    </figure>
                  ))}
                  {isAqua && Object.values(aquaScreens).map(screen => (
                    <figure key={screen.src}>
                      <AquaScreen screen={screen} sizes="154px" />
                      <figcaption>{t(screen.label)}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              <div className="work-dialog-story">
                {study.details.map((detail, index) => (
                  <section key={detail.heading}>
                    <span className="work-detail-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{detail.heading}</h3>
                      <p>{detail.body}</p>
                    </div>
                  </section>
                ))}
              </div>
              {isClientCaseStudy(study.id) && (
                <div className="work-dialog-links">
                  <PublicLink className="work-dialog-link" href={publicRoutes[study.id].en}>
                    {t("caseStudyReadFull")}<ArrowUpRight size={18} aria-hidden="true" />
                  </PublicLink>
                </div>
              )}
              {study.url && (
                <div className="work-dialog-links">
                  <a
                    className="work-dialog-link"
                    href={study.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {primaryVisitLabel}
                    <ArrowUpRight size={18} />
                    <span className="sr-only">{t("opensInANewTab")}</span>
                  </a>
                  {study.relatedLinks?.map(link => (
                    <a
                      key={link.url}
                      className="work-dialog-link work-dialog-link-secondary"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <ArrowUpRight size={18} />
                      <span className="sr-only">{t("opensInANewTab")}</span>
                    </a>
                  ))}
                </div>
              )}
              <DialogClose asChild>
                <button className="work-dialog-back">{t("backToTheCollection")}</button>
              </DialogClose>
            </DialogContent>
  );
}
