import { usePublicLocale } from "@/content/i18n";
import type { MessageKey } from "@/content/messages.en";
import ResponsiveShowcaseImage from "@/components/ResponsiveShowcaseImage";
import "./aqua-screen.css";

type Screen = { src: string; alt: MessageKey; label: MessageKey };

export const aquaScreens = {
  dashboard: {
    src: "/showcase/AquaDashboard.png",
    alt: "hopstecAquaDashboard",
    label: "aquaLiveWaterControls",
  },
  alerts: {
    src: "/showcase/Aquaalert.png",
    alt: "aquaAlertsScreen",
    label: "aquaWaterAlerts",
  },
  menu: {
    src: "/showcase/AquaMenu.png",
    alt: "hopstecAquaMobileMenu",
    label: "hopstecAquaMobileMenu",
  },
} satisfies Record<string, Screen>;

export function AquaScreen({
  screen,
  sizes,
  decorative = false,
  eager = false,
}: {
  screen: Screen;
  sizes: string;
  decorative?: boolean;
  eager?: boolean;
}) {
  const { t } = usePublicLocale();
  return (
    <span className="aqua-screen">
      <ResponsiveShowcaseImage
        src={screen.src}
        alt={decorative ? "" : t(screen.alt)}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
    </span>
  );
}
