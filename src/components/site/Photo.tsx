import { useState } from "react";
import { cn } from "@/lib/utils";

/** Image that fades in when loaded and disappears cleanly if it fails, leaving the backdrop behind it. */
export function Photo({ src, alt = "", className, eager = false }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  const [ok, setOk] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setOk(true)}
      onError={() => setFailed(true)}
      className={cn("transition-opacity duration-700", ok ? "opacity-100" : "opacity-0", className)}
    />
  );
}
