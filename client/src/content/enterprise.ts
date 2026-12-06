import { PRODUCT_URLS, productCopy } from "./public-seo";
import { en } from "@/content/messages.en";
import type { LucideIcon } from "lucide-react";
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
  COMPANY_WEBSITE,
} from "@shared/const";
import { Brain, Cpu, Globe, HeartPulse, Server, Workflow } from "lucide-react";

export const enterpriseHero = {
  headlineLine1: en.authorityHeroLead,
  headlineLine2: en.authorityHeroFocus,
  subheadline:
    en.authorityHeroIntro,
  locationTag: en.parisBasedPrecisionBuilt,
  ctaSeeWork: en.authorityHeroWork,
  ctaGetInTouch: en.authorityHeroContact,
  techChips: [
    en.react19,
    en.django,
    en.temporal,
    en.esp32,
    en.postgresql,
    en.nextJs,
  ],
};

export const enterpriseTrustedBy = {
  title: en.builtForTeamsThatNeed,
  clients: [
    { label: en.semiconductorManufacturing, sector: en.industrial },
    { label: en.prestigeByEkhaya, sector: en.operations },
    { label: en.healthtech, sector: en.regulated },
    { label: en.iotFacilities, sector: en.connectedHardware },
  ],
};

export const enterpriseProducts = {
  title: en.productsWeBuildAndOperate,
  intro:
    en.alongsideClientWorkWeShip,
  items: [
    {
      id: "20hecto",
      name: en.text20hecto,
      tagline: en.nutritionAndMetabolicWellnessApp,
      status: en.liveOnIosAndGoogle,
      url: PRODUCT_URLS.twentyHecto,
    },
    {
      id: "guardian",
      name: en.hopstecGuardian,
      tagline: productCopy.en.guardian,
      status: en.live297,
      url: PRODUCT_URLS.guardian,
    },
    {
      id: "hopstec-aqua",
      name: en.hopstecAquaHa100,
      tagline: productCopy.en.aqua,
      status: en.patentFiledCeDocs,
      url: "/hopstec-aqua",
    },
  ],
};

export const enterpriseCraft = {
  kicker: en.savoirFaire,
  title: en.theCraftBehindTheWork,
  intro:
    en.interactiveModelsOfHowWe,
};

export const enterpriseTechStack = {
  kicker: en.stack,
  title: en.technologiesWeShipWith,
  intro:
    en.productionGradeStacksAcrossWeb,
};

export const enterpriseAbout = {
  title: en.whoWeAre,
  paragraphs: [
    en.hopstecInnovationWasBuiltOn,
    en.weAreAParisBased,
    en.alongsideOurConsultancyWorkWe,
    productCopy.en.disclaimer,
    en.text20hectoGoesBeyondCalorieCounting,
    en.building20hectoTaughtUsSomething,
    en.aboutClientStandard,
  ],
};

export type EnterpriseService = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export const enterpriseServices = {
  title: en.whatWeBuild,
  intro:
    en.weWorkAcrossTheFull,
  items: [
    {
      icon: Globe,
      title: en.customWebAndMobileApplications,
      body: en.weDesignAndBuildWeb,
    },
    {
      icon: Server,
      title: en.devopsAndInfrastructure,
      body: en.shippingSoftwareIsOnlyHalf,
    },
    {
      icon: Workflow,
      title: en.automationAndInternalTooling,
      body: en.manualProcessesThatRunOn,
    },
    {
      icon: HeartPulse,
      title: en.healthtechAndRegulatedEnvironments,
      body: en.weHaveDirectExperienceBuilding,
    },
    {
      icon: Cpu,
      title: en.iotAndConnectedDevices,
      body: en.weDesignAndBuildConnected,
    },
    {
      icon: Brain,
      title: en.aiIntegration,
      body: en.weIntegrateAiCapabilitiesInto,
    },
  ] satisfies EnterpriseService[],
};

export type CaseStudyDetailSection = {
  heading: string;
  body: string;
};

export type EnterpriseCaseStudy = {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  techStack: string;
  deployment?: string;
  url?: string;
  image?: string;
  imageAlt?: string;
  isGuardian?: boolean;
  relatedLinks?: { label: string; url: string }[];
  details: CaseStudyDetailSection[];
};

export const enterpriseCaseStudies = {
  title: en.builtToMakeADifference,
  intro:
    en.realProductsRealOperationalChallenges,
  items: [
    {
      id: "20hecto",
      title: en.text20hectoNutritionAndMetabolicWellness,
      tags: [en.healthtech, en.webAndMobile, en.aiIntegration],
      summary:
        en.aNutritionAndMetabolicWellness,
      techStack: "React 19, Node.js, Neon PostgreSQL",
      deployment: "app.20hecto.com",
      url: PRODUCT_URLS.twentyHecto,
      image: "/showcase/real/20hecto-metabolic-score.jpeg",
      imageAlt: en.text20hectoMetabolicHealthScoreOn,
      details: [
        {
          heading: en.theProblem,
          body: en.peopleManagingDiabetesPcosThyroid,
        },
        {
          heading: en.theSolution,
          body: en.aFullStackNutritionAnd,
        },
        {
          heading: en.practitionerSharing,
          body: en.thePractitionerPortalAllowsDietitians,
        },
        {
          heading: en.status,
          body: en.liveOnBothIosAnd,
        },
      ],
    },
    {
      id: "talaria",
      title: en.talariaLogisticsAndShipmentDashboard,
      tags: [en.internalTooling, en.webApplication, en.automation],
      summary:
        en.aFlaskBasedInternalLogistics,
      techStack: "Python, Flask, PostgreSQL",
      deployment: en.internalDeployment,
      image: "/showcase/Talaria1.png",
      imageAlt: en.talariaLogisticsAndShipmentDashboard347,
      details: [
        {
          heading: en.theProblem,
          body: en.aPhotonicIntegratedCircuitsManufacturer,
        },
        {
          heading: en.theSolution,
          body: en.talariaIsAFlaskBased,
        },
        {
          heading: en.status,
          body: en.deployedInAProductionEnvironment,
        },
      ],
    },
    {
      id: "hopstec-aqua",
      title: en.hopstecAquaHa100Smart354,
      tags: [en.iot, en.embeddedHardware, en.cloudBackend],
      summary:
        en.anEsp32BasedIotDevice,
      techStack: "ESP32, Django, HiveMQ MQTT, Railway",
      deployment: "hopstecinnovation.com",
      url: "/hopstec-aqua",
      image: "/showcase/AquaDashboard.png",
      imageAlt: en.hopstecAquaSmartWaterManagement,
      details: [
        {
          heading: en.theProblem,
          body: en.waterConsumptionMonitoringInFacilities,
        },
        {
          heading: en.theSolution,
          body: en.hopstecAquaHa100Is,
        },
        {
          heading: en.additionalWork,
          body: en.theProductIncludesFullCe,
        },
      ],
    },
    {
      id: "prestige",
      title: en.prestigeHopsvoirCarWashExperience,
      tags: [en.webApplication, en.businessOperations, en.fullStack],
      summary:
        en.aConnectedCustomerBookingExperience,
      techStack: "Next.js, Prisma, PostgreSQL",
      deployment: "prestigebyekhaya.com",
      url: "https://prestigebyekhaya.com/",
      relatedLinks: [
        { label: en.visitHopsvoir, url: "https://hopsvoir.com/#carwash" },
      ],
      image: "/showcase/real/prestige-customer-booking.jpeg",
      imageAlt: en.prestigeCustomerCarWashBooking372,
      details: [
        {
          heading: en.theProblem,
          body: en.aCarWashBusinessIn,
        },
        {
          heading: en.theSolution,
          body: en.prestigeGivesCustomersAPolished,
        },
        {
          heading: en.status,
          body: en.builtSpecificallyForTheSouth,
        },
      ],
    },
    {
      id: "guardian",
      title: en.hopstecGuardianCybersecurityAiThreat,
      tags: [en.cybersecurity380, en.aiIntegration, en.workflowOrchestration],
      summary:
        en.aDjangoBasedThreatInvestigation,
      techStack:
        "Python, Django 4.2, Temporal Python SDK, Anthropic Claude API, SQLite, Tailwind",
      deployment: "hopstechguardian.com",
      url: PRODUCT_URLS.guardian,
      isGuardian: true,
      details: [
        {
          heading: en.theProblem,
          body: en.fraudDetectionAndThreatInvestigation,
        },
        {
          heading: en.theSolution,
          body: en.guardianIsADjangoBased,
        },
        {
          heading: en.architecture,
          body: en.investigationsRunOutsideTheNormal,
        },
        {
          heading: en.operationalFeatures,
          body: en.beyondTheAiPipelineGuardian,
        },
        {
          heading: en.status,
          body: en.liveAtHopstechguardianComBuilt,
        },
      ],
    },
  ] satisfies EnterpriseCaseStudy[],
};

export const enterpriseMetrics = [
  { value: 5, suffix: "+", label: en.productsShipped },
  { value: 4, label: en.industryVerticals },
  { value: en.paris, label: en.headquarters, static: true },
  { value: en.fullStack398, label: en.designToDeployment, static: true },
] as const;

export type SocialProofQuote = {
  kind: "quote";
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  project: string;
  projectHref?: string;
};

export type SocialProofOutcome = {
  kind: "outcome";
  id: string;
  project: string;
  projectHref?: string;
  result: string;
  detail: string;
  status: string;
};

export type SocialProofItem = SocialProofQuote | SocialProofOutcome;

/**
 * Homepage social proof is curated content — not seed placeholders.
 * Only include quotes you can stand behind; otherwise use outcome cards tied to shipped work.
 */
export const enterpriseSocialProof = {
  kicker: en.proof,
  titleLead: en.resultsThat,
  titleEm: en.holdUp,
  titleTrail: en.inProduction,
  intro:
    en.quotesFromTeamsWeHave,
  items: [
    {
      kind: "quote",
      id: "prestige-papy",
      quote:
        en.herveDeliveredACarWash,
      name: en.papyKapole,
      role: en.ceo,
      company: "PRESTIGE by Ekhaya",
      project: "Prestige + Hopsvoir",
      projectHref: "https://prestigebyekhaya.com/",
    },
    {
      kind: "outcome",
      id: "talaria-ops",
      project: "Talaria",
      result: en.shipmentProcessingMovedFromScattered,
      detail:
        en.builtForAPhotonicIntegrated,
      status: en.inProduction410,
    },
    {
      kind: "outcome",
      id: "20hecto-live",
      project: "20Hecto",
      projectHref: PRODUCT_URLS.twentyHecto,
      result: en.liveNutritionAndMetabolicWellness,
      detail:
        en.shippedAsAFullStack,
      status: en.liveIosAndroid,
    },
    {
      kind: "outcome",
      id: "guardian-live",
      project: "Hopstec Guardian",
      projectHref: PRODUCT_URLS.guardian,
      result: en.aiThreatInvestigationsWithDurable,
      detail:
        en.threeAgentsTemporalOrchestrationCase,
      status: en.live297,
    },
  ] satisfies SocialProofItem[],
};

export const enterpriseFounder = {
  name: en.herveKajingu,
  role: en.founderLeadEngineer,
  bio: en.parisBasedFullStackFrom,
  linkedinUrl: "https://linkedin.com/in/herve-kajingu",
};

export const enterpriseCta = {
  title: en.readyToBuildSomethingThat,
  intro:
    en.tellUsAboutYourProduct421,
  cta: en.startAConversation,
  href: "/contact",
};

export const enterpriseContact = {
  kicker: en.contact,
  title: en.startAConversation,
  intro:
    en.haveAProductPlatformOr,
  infoTitle: en.directLines,
  infoIntro: en.preferEmailOrACall,
  emailLabel: en.email128,
  phoneLabel: en.phone,
  hqLabel: en.headquarters,
  responseTitle: en.responseTime,
  responseBody:
    en.businessInquiriesAreAnsweredWithin,
  formTitle: en.tellUsAboutTheWork,
  formIntro:
    en.scopeTimelineAndGoalsAre,
  successTitle: en.messageReceived,
  successBody:
    en.thankYouForReachingOut,
  successCta: en.sendAnotherMessage,
  submitLabel: en.sendMessage,
  submittingLabel: en.sending,
  phonePlaceholder: "+33 6 00 00 00 00",
};

export const enterpriseCareers = {
  kicker: en.careers,
  title: en.buildSoftwareThatShipsIn440,
  intro:
    en.hopstecInnovationIsAParis,
  pathsTitle: en.whereYouCanGrow,
  pathsIntro:
    en.weDevelopEngineersAcrossThe,
  paths: [
    {
      title: en.fullStackEngineering,
      description:
        en.designAndShipWebAnd,
    },
    {
      title: en.devopsInfrastructure,
      description:
        en.buildCiCdPipelinesContainer,
    },
    {
      title: en.healthtechRegulatedSystems,
      description:
        en.workOnClinicalGradeData,
    },
    {
      title: en.iotEmbedded,
      description:
        en.connectHardwareFirmwareMqttBackends,
    },
  ],
  openRolesTitle: en.openRoles,
  openRolesIntro:
    en.weDoNotAlwaysHave,
  openRolesNote:
    en.noOpenPositionsListedRight,
  cta: en.sendYourProfile,
  ctaHref: "/contact",
  ctaHint:
    en.includeYourGithubLinkedinOr,
};

export const enterpriseSectionNav: readonly { id: string; label: string; href?: string }[] = [
  { id: "about", label: en.about },
  { id: "products", label: en.products },
  { id: "services", label: en.services },
  { id: "case-studies", label: en.work },
  { id: "craft", label: en.craft },
  { id: "how-we-ship", label: en.process },
  { id: "contact", label: en.contact, href: "/contact" },
];

export const enterpriseHowWeShip = {
  kicker: en.delivery,
  title: en.howWeShip,
  intro:
    en.everyEngagementFollowsADisciplined,
  stages: [
    {
      name: en.discover,
      desc: en.defineTheProblemScopeAnd,
    },
    {
      name: en.architect,
      desc: en.designSystemsAroundYourWorkflows,
    },
    { name: en.build, desc: en.iterativeDevelopmentWithContinuousFeedback },
    { name: en.test, desc: en.automatedQualityGatesAtEvery },
    { name: en.deploy, desc: en.stagingValidationBeforeProductionRelease },
    { name: en.operate, desc: en.monitoringHandoverAndLongTerm },
  ],
};

export const enterpriseClientVisibility = {
  badge: en.forClients,
  title: en.workWithFullVisibility,
  intro:
    en.everyClientGetsADedicated,
  features: [
    {
      title: en.secureAccess,
      description:
        en.passwordlessMagicLinkAuthenticationWith,
    },
    {
      title: en.projectDashboard,
      description:
        en.liveProgressMilestonesPhasesAnd,
    },
    {
      title: en.directCommunication,
      description: en.messagingSupportTicketsAndActivity,
    },
    {
      title: en.paymentTransparency,
      description:
        en.invoiceTrackingInstallmentSchedulesAnd,
    },
  ],
  cta: en.accessYourPortal,
};

export const enterpriseFooter = {
  companyName: COMPANY_NAME,
  address: COMPANY_ADDRESS,
  website: COMPANY_WEBSITE.replace(/^https?:\/\//, ""),
  websiteUrl: COMPANY_WEBSITE,
  email: COMPANY_EMAIL,
  phone: COMPANY_PHONE,
  phoneHref: COMPANY_PHONE_HREF,
  trustLine: en.gdprAwareHealthtechExperienceParis,
  tagline:
    en.parisBasedSoftwareConsultancyCustom,
  companyLinks: [
    { label: en.about, href: "/#about" },
    { label: en.services, href: "/#services" },
    { label: en.savoirFaire, href: "/#craft" },
    { label: en.careers, href: "/careers" },
  ],
  workLinks: [
    { label: en.caseStudies, href: "/#case-studies" },
    { label: en.text20hecto, href: PRODUCT_URLS.twentyHecto, external: true },
    { label: en.hopstecGuardian, href: PRODUCT_URLS.guardian, external: true },
    { label: en.hopstecAqua498, href: "/hopstec-aqua" },
  ],
  clientLinks: [
    { label: en.clientPortal499, href: "/client-portal" },
    { label: en.contact, href: "/contact" },
  ],
  legalLinks: [
    { label: en.privacy, href: "/privacy" },
    { label: en.terms, href: "/terms" },
  ],
  socialLinks: [
    {
      label: en.linkedin,
      href: "https://linkedin.com/in/herve-kajingu",
      network: "linkedin" as const,
    },
  ],
  frenchTech: {
    label: en.memberOfLaFrenchTech,
    href: "https://www.frenchtech-grandparis.com",
  },
  /** @deprecated use companyLinks — kept for Navigation compatibility */
  navLinks: [
    { label: en.about, href: "/#about" },
    { label: en.services, href: "/#services" },
    { label: en.caseStudies507, href: "/#case-studies" },
    { label: en.careers, href: "/careers" },
    { label: en.contact, href: "/contact" },
  ],
};
