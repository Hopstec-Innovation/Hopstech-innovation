import { en } from "@/content/messages.en";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDocument = {
  kicker: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const enterprisePrivacy: LegalDocument = {
  kicker: en.legal,
  title: en.privacyPolicy,
  updated: en.text13September2026,
  intro: en.privacyIntro,
  sections: [
    {
      heading: en.text1DataController,
      paragraphs: [
        en.privacyControllerAddress,
        en.privacyRequestsEmail,
      ],
    },
    {
      heading: en.text2DataWeCollect,
      paragraphs: [
        en.dependingOnHowYouInteract,
      ],
      bullets: [
        en.identityAndContactDetailsName,
        en.messageContentAndProjectContext,
        en.clientPortalAccountIdentifiersAnd,
        en.technicalDataSuchAsIp,
      ],
    },
    {
      heading: en.text3WhyWeProcessData,
      paragraphs: [en.weProcessPersonalDataTo],
      bullets: [
        en.respondToInquiriesAndEvaluate,
        en.provideSecureAndImproveOur,
        en.performContractsWithClientsAnd,
        en.meetLegalAccountingAndSecurity,
      ],
    },
    {
      heading: en.text4LegalBases,
      paragraphs: [
        en.underTheGdprOurProcessing,
      ],
    },
    {
      heading: en.text5Retention,
      paragraphs: [
        en.contactAndCareersInquiriesAre,
        en.clientPortalDataIsRetained,
      ],
    },
    {
      heading: en.text6Sharing,
      paragraphs: [
        en.weDoNotSellPersonal,
        en.weMayAlsoDiscloseData,
      ],
    },
    {
      heading: en.text7InternationalTransfers,
      paragraphs: [
        en.ifDataIsProcessedOutside,
      ],
    },
    {
      heading: en.text8YourRights,
      paragraphs: [
        en.subjectToApplicableLawYou,
        en.privacyRightsAndCnil,
      ],
    },
    {
      heading: en.text9CookiesAndSimilarTechnologies,
      paragraphs: [
        en.weMayUseEssentialCookies,
      ],
    },
    {
      heading: en.text10Security,
      paragraphs: [
        en.weApplyTechnicalAndOrganisational,
      ],
    },
    {
      heading: en.text11Updates,
      paragraphs: [
        en.weMayUpdateThisPolicy,
      ],
    },
  ],
};

export const enterpriseTerms: LegalDocument = {
  kicker: en.legal,
  title: en.termsOfUse,
  updated: en.text13September2026,
  intro: en.termsIntro,
  sections: [
    {
      heading: en.text1WhoWeAre,
      paragraphs: [
        en.termsCompanyContact,
      ],
    },
    {
      heading: en.text2WebsiteContent,
      paragraphs: [
        en.informationOnThisWebsiteIs,
        en.weAimToKeepContent,
      ],
    },
    {
      heading: en.text3ProfessionalServices,
      paragraphs: [
        en.customSoftwareDevopsAndRelated,
      ],
    },
    {
      heading: en.text4ClientPortal,
      paragraphs: [
        en.accessToTheClientPortal,
        en.portalContentProjectStatusFiles,
      ],
    },
    {
      heading: en.text5AcceptableUse,
      paragraphs: [
        en.youAgreeNotToMisuse,
      ],
    },
    {
      heading: en.text6IntellectualProperty,
      paragraphs: [
        en.termsIntellectualProperty,
        en.clientDeliverablesAndProductIp,
      ],
    },
    {
      heading: en.text7ThirdPartyLinksAnd,
      paragraphs: [
        en.theSiteMayLinkTo,
      ],
    },
    {
      heading: en.text8LimitationOfLiability,
      paragraphs: [
        en.toTheFullestExtentPermitted,
        en.liabilityForContractedProfessionalServices,
      ],
    },
    {
      heading: en.text9Privacy,
      paragraphs: [
        en.personalDataIsProcessedIn,
      ],
    },
    {
      heading: en.text10GoverningLaw,
      paragraphs: [
        en.theseTermsAreGovernedBy,
      ],
    },
    {
      heading: en.text11Changes,
      paragraphs: [
        en.weMayReviseTheseTerms,
      ],
    },
  ],
};
