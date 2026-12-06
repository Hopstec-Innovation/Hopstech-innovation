const SHOWCASE_PREFIX = "/showcase/";
const SHOWCASE_WIDTHS = [640, 1280] as const;

const dimensions: Record<string, readonly [number, number]> = {
  "AquaDashboard.png": [1000, 2165],
  "AquaDevices.png": [1000, 2165],
  "AquaMenu.png": [1000, 2174],
  "Aquaalert.png": [1000, 2174],
  "Talaria1.png": [3322, 1738],
  "real/20hecto-metabolic-score.jpeg": [1041, 2048],
  "real/20hecto-sign-in.jpeg": [1046, 2048],
  "real/guardian-agent-team.jpeg": [1080, 1335],
  "real/guardian-home.jpeg": [1080, 1462],
  "real/guardian-iris-workflow.jpeg": [986, 2048],
  "real/guardian-orion.jpeg": [1080, 1490],
  "real/guardian-vega-atlas.jpeg": [1080, 1788],
  "real/hopsvoir-inventory.jpeg": [1080, 1953],
  "real/hopsvoir-live-queue.jpeg": [1046, 2048],
  "real/hopsvoir-revenue-analytics.jpeg": [1043, 2048],
  "real/hopsvoir-revenue-overview.jpeg": [1045, 2048],
  "real/hopsvoir-start-carwash.jpeg": [1080, 1958],
  "real/prestige-customer-booking.jpeg": [1080, 1961],
};

export function getShowcaseDimensions(src: string) {
  const size = dimensions[src.slice(SHOWCASE_PREFIX.length)];
  return size ? { width: size[0], height: size[1] } : undefined;
}

export function getShowcaseOptimizedSrcSet(src: string) {
  if (!src.startsWith(SHOWCASE_PREFIX) || src.startsWith(SHOWCASE_PREFIX + "real/")) {
    return null;
  }

  const filename = src.slice(SHOWCASE_PREFIX.length);
  const extensionIndex = filename.lastIndexOf(".");

  if (extensionIndex === -1) {
    return null;
  }

  const basename = filename.slice(0, extensionIndex);

  return SHOWCASE_WIDTHS.map(
    (width) => `/showcase/optimized/${basename}-${width}.webp ${width}w`,
  ).join(", ");
}
