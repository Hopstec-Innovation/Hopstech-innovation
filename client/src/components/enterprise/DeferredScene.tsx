import { Suspense, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

export function DeferredScene({ label, children }: { label: string; children: ReactNode }) {
  const [ref, nearViewport] = useIntersectionObserver({
    threshold: 0,
    rootMargin: "300px",
    freezeOnceVisible: true,
  });
  const placeholder = (
    <div className="flex h-full items-center justify-center bg-slate-900/50">
      <div className="text-center">
        <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-[var(--hopstec-teal)]" />
        <p className="text-gray-400">{label}</p>
      </div>
    </div>
  );
  return (
    <div ref={ref} className="relative h-[420px] md:h-[500px]">
      <Suspense fallback={placeholder}>{nearViewport ? children : placeholder}</Suspense>
    </div>
  );
}
