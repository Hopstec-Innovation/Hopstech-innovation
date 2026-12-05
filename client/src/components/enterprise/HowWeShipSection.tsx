import { useLocalizedCopy, usePublicLocale } from "@/content/i18n";
import { lazy } from "react";
import { DeferredScene } from "./DeferredScene";
import { FadeIn } from "@/components/animations/FadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { enterpriseHowWeShip as enterpriseHowWeShipSource } from "@/content/enterprise";

const DevOpsPipelineScene = lazy(() => import("@/components/3d/DevOpsPipelineScene").then(module => ({ default: module.DevOpsPipelineScene })));

const HowWeShipSection = () => {
  const enterpriseHowWeShip = useLocalizedCopy(enterpriseHowWeShipSource);
  const { t } = usePublicLocale();
  return (
    <section
      id="how-we-ship"
      className="border-t border-white/5 bg-slate-900/30 pb-24 pt-20 md:pb-32 md:pt-24"
    >
      <div className="container mx-auto px-4">
        <FadeIn className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[var(--hopstec-teal)]">
            {enterpriseHowWeShip.kicker}
          </p>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            {enterpriseHowWeShip.title}
          </h2>
          <p className="text-base leading-7 text-gray-300 md:text-lg">
            {enterpriseHowWeShip.intro}
          </p>
        </FadeIn>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-3">
          <FadeIn delay={0.2} className="lg:col-span-2">
            <Card className="overflow-hidden border-slate-700 bg-slate-800/50">
              <CardContent className="p-0">
                <DeferredScene label={t("loadingPipeline")}><DevOpsPipelineScene /></DeferredScene>
                <div className="border-t border-slate-700 bg-slate-900/50 p-4">
                  <p className="text-center text-sm text-gray-400">{t("interactive3dPipelineDragTo")}</p>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.4} className="space-y-3">
            {enterpriseHowWeShip.stages.map((stage, index) => (
              <div
                key={stage.name}
                className="flex items-start gap-3 rounded-lg border border-slate-700/80 bg-slate-900/50 p-4 transition-colors hover:border-[var(--hopstec-teal)]/30"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--hopstec-teal)]/10 text-sm font-bold text-[var(--hopstec-teal)]">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-white">{stage.name}</p>
                  <p className="text-sm text-gray-400">{stage.desc}</p>
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default HowWeShipSection;
