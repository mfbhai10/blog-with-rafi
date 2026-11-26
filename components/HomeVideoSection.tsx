"use client";

import { useState } from "react";
import VideoCard from "@/components/VideoCard";
import VideoModal from "@/components/VideoModal";
import type { VideoItem } from "@/lib/videos";

interface HomeVideoSectionProps {
  videos: VideoItem[];
}

export default function HomeVideoSection({ videos }: HomeVideoSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onPlay={(selected) => setActiveVideo(selected)}
          />
        ))}
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
