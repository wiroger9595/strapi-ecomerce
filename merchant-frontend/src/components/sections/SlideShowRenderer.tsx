'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia, isVideoUrl } from '@/lib/strapi';

interface Slide {
  title?: string;
  description?: string;
  imageUrl?: string;
  imageId?: number;
}

interface Props { block: BlockData; }

export function SlideShowRenderer({ block }: Props) {
  const c = block.content as {
    slides?: Slide[];
    autoPlay?: boolean;
    interval?: number;         // seconds
    overlayOpacity?: number;   // 0-100
    textPosition?: 'left' | 'center' | 'right';
    height?: number;           // px, default 520
  } | undefined;

  const slides = c?.slides ?? [];
  const autoPlay = c?.autoPlay ?? true;
  const interval = (c?.interval ?? 5) * 1000;
  const overlayOpacity = (c?.overlayOpacity ?? 55) / 100;
  const textPosition = c?.textPosition ?? 'left';
  const sectionHeight = c?.height ?? 520;
  const images = block.images ?? [];

  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const next = useCallback(() => setCurrent(i => (i + 1) % Math.max(total, 1)), [total]);
  const prev = () => setCurrent(i => (i - 1 + Math.max(total, 1)) % Math.max(total, 1));

  useEffect(() => {
    if (!autoPlay || total <= 1) return;
    const t = setInterval(next, interval);
    return () => clearInterval(t);
  }, [autoPlay, interval, next, total]);

  if (total === 0) {
    return (
      <section className="relative w-full flex items-center" style={{ minHeight: sectionHeight, background: '#1C1C37' }}>
        <div className="max-w-5xl mx-auto px-10 py-16">
          <p className="text-white/50 text-sm">請在右側新增輪播內容</p>
        </div>
      </section>
    );
  }

  const slide = slides[current];
  const mediaUrl =
    getStrapiMedia(slide.imageUrl) ||
    getStrapiMedia(images[current]?.url) ||
    null;
  const isVideo = isVideoUrl(mediaUrl);

  const textAlign =
    textPosition === 'center' ? 'items-center text-center' :
    textPosition === 'right'  ? 'items-end text-right' :
                                'items-start text-left';

  const gradientDir =
    textPosition === 'center' ? 'to bottom' :
    textPosition === 'right'  ? 'to left' :
                                'to right';

  return (
    <section className="relative w-full overflow-hidden" style={{ height: sectionHeight }}>

      {/* Background media — crossfade via opacity */}
      {slides.map((s, i) => {
        const url = getStrapiMedia(s.imageUrl) || getStrapiMedia(images[i]?.url) || null;
        const vid = isVideoUrl(url);
        if (!url) return null;
        return (
          <div key={i} className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === current ? 1 : 0, zIndex: 0 }}>
            {vid ? (
              <video src={url} className="w-full h-full object-cover" autoPlay muted loop playsInline />
            ) : (
              <Image src={url} alt="" fill className="object-cover" priority={i === 0} />
            )}
          </div>
        );
      })}

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10"
        style={{
          background: `linear-gradient(${gradientDir}, rgba(0,0,0,${overlayOpacity}) 0%, rgba(0,0,0,${overlayOpacity * 0.4}) 60%, transparent 100%)`,
        }}
      />

      {/* Text */}
      <div className={`absolute inset-0 z-20 flex flex-col justify-center px-8 sm:px-14 lg:px-20 ${textAlign}`}>
        <div className="max-w-xl">
          {slide.title && (
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-white drop-shadow">
              {slide.title}
            </h2>
          )}
          {slide.description && (
            <p className="text-sm sm:text-base leading-relaxed text-white/85 drop-shadow">
              {slide.description}
            </p>
          )}
        </div>
      </div>

      {/* Arrows */}
      {total > 1 && (
        <>
          <button onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
            style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}>
            <svg viewBox="0 0 16 16" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M10 4L6 8l4 4"/>
            </svg>
          </button>
          <button onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
            style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}>
            <svg viewBox="0 0 16 16" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M6 4l4 4-4 4"/>
            </svg>
          </button>
        </>
      )}

      {/* Dots */}
      {total > 1 && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? '24px' : '8px',
                height: '8px',
                background: i === current ? 'white' : 'rgba(255,255,255,0.45)',
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
