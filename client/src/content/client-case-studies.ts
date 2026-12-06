import { enterpriseCaseStudies, enterpriseSocialProof } from "./enterprise";
import { en } from "./messages.en";
import { type ClientCaseStudyId } from "./public-routes";

type WorkflowStep = { title: string; detail: string };

export const clientCaseStudies = {
  talaria: {
    name: "Talaria",
    title: en.talariaCaseTitle,
    delivery: en.talariaCaseDelivery,
    decision: en.talariaCaseDecision,
    workflow: [
      { title: en.talariaCaseRecord, detail: en.talariaCaseRecordDetail },
      { title: en.talariaCaseUpdate, detail: en.talariaCaseUpdateDetail },
      { title: en.talariaCaseFollow, detail: en.talariaCaseFollowDetail },
    ],
  },
  prestige: {
    name: "Prestige + Hopsvoir",
    title: en.prestigeCaseTitle,
    delivery: en.prestigeCaseDelivery,
    decision: en.prestigeCaseDecision,
    workflow: [
      { title: en.prestigeCaseBook, detail: en.prestigeCaseBookDetail },
      { title: en.prestigeCaseArrival, detail: en.prestigeCaseArrivalDetail },
      { title: en.prestigeCaseOperate, detail: en.prestigeCaseOperateDetail },
    ],
  },
} satisfies Record<
  ClientCaseStudyId,
  { name: string; title: string; delivery: string; decision: string; workflow: WorkflowStep[] }
>;

export function getClientCaseStudy(id: ClientCaseStudyId) {
  const project = enterpriseCaseStudies.items.find(study => study.id === id);
  if (!project) throw new Error(`Missing portfolio entry for ${id}`);
  return { ...clientCaseStudies[id], project };
}

export const prestigeClientQuote = enterpriseSocialProof.items.find(
  item => item.kind === "quote" && item.id === "prestige-papy"
);
