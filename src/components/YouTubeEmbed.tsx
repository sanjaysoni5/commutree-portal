"use client";
import { useState } from "react";
import Image from "next/image";
import { getYouTubeThumbnail } from "@/lib/seo";

interface YouTubeEmbedProps { videoId: string; title: string; }

export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative w-full aspect-video rounded-lg overflow-hidden my-6 bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={`Video: ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="relative w-full aspect-video rounded-lg overflow-hidden my-6 bg-black cursor-pointer group"
      aria-label={`Play video: ${title}`}
    >
      <Image
        src={getYouTubeThumbnail(videoId)}
        alt={`Video: ${title}`}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 800px"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:bg-red-700 transition-colors">
          <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </button>
  );
}
