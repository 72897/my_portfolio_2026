"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectPreviewVisualProps {
  image?: string;
  title: string;
  className?: string;
}

/** Project screenshot. Renders nothing when there is no image or it fails to load. */
export function ProjectPreviewVisual({
  image,
  title,
  className,
}: ProjectPreviewVisualProps) {
  const [failed, setFailed] = useState(false);

  if (!image || failed) return null;

  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-xl border border-border bg-muted",
        className
      )}
    >
      {/* next/image only optimises local files; admin-set remote URLs stay plain. */}
      {image.startsWith("/") ? (
        <Image
          src={image}
          alt={`Screenshot of ${title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
          onError={() => setFailed(true)}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`Screenshot of ${title}`}
          className="absolute inset-0 h-full w-full object-cover object-top"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
