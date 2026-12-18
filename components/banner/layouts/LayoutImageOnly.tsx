"use client";

// File: frontend/components/banner/layouts/LayoutImageOnly.tsx
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import type { SliderBanner } from "@/src/schemas/slider.schema";

export default function LayoutImageOnly({ banner }: { banner: SliderBanner }) {
    const { media, title, destUrl, openInNewTab } = banner;
    const videoRef = useRef<HTMLVideoElement>(null);

    const isVideo = Boolean(media?.videoUrl);

    const content = (
        <div className="banner-slot relative w-full overflow-hidden border border-[var(--color-border-subtle)]">
            {/* ── Media ─────────────────────────────────────────── */}
            {isVideo ? (
                <video
                    ref={videoRef}
                    src={media!.videoUrl!}
                    poster={media!.videoPoster ?? media!.imageUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                />
            ) : media?.imageUrl ? (
                <Image
                    src={media.imageUrl}
                    alt={media.altText ?? title ?? ""}
                    fill
                    className={media.objectFit === "contain" ? "object-contain" : "object-cover"}
                    sizes="100vw"
                    priority
                    unoptimized
                />
            ) : null}
        </div>
    );

    if (!destUrl) return content;

    return (
        <Link
            href={destUrl}
            target={openInNewTab ? "_blank" : undefined}
            rel={openInNewTab ? "noopener noreferrer" : undefined}
            aria-label={title ?? banner.name}
            className="block w-full h-full"
        >
            {content}
        </Link>
    );
}