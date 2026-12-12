"use client";

import { useCallback, useState } from "react";

interface LinkedInEmbedProps {
  embedId: string;
  backupVideoPath: string;
  title: string;
}

type EmbedState = "loading" | "loaded" | "failed" | "empty";

export function LinkedInEmbed({ embedId, backupVideoPath, title }: LinkedInEmbedProps) {
  // With no embed id we go straight to the local video, with no network round trip.
  const [state, setState] = useState<EmbedState>(embedId ? "loading" : "empty");

  const handleLoad = useCallback(() => setState("loaded"), []);
  const handleError = useCallback(() => setState("failed"), []);

  const showVideo = state === "failed" || state === "empty";

  if (!showVideo) {
    return (
      <div className="relative w-full overflow-hidden border border-ink bg-paper-2">
        {state === "loading" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-paper-2">
            <div className="size-6 animate-spin rounded-full border-2 border-ink/20 border-t-ink motion-reduce:animate-none" />
            <span className="label">Loading embed</span>
          </div>
        )}
        <iframe
          src={`https://www.linkedin.com/embed/feed/update/${embedId}`}
          className="h-full min-h-[420px] w-full border-0"
          title={`LinkedIn: ${title}`}
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-popups"
          onLoad={handleLoad}
          onError={handleError}
        />
      </div>
    );
  }

  return (
    <figure className="m-0 flex flex-col gap-3">
      <video
        controls
        playsInline
        preload="metadata"
        className="w-full border border-ink bg-ink"
        aria-label={`Demo recording: ${title}`}
      >
        <source src={backupVideoPath} type="video/mp4" />
        <track kind="captions" srcLang="en" label="English" default />
        Your browser does not support HTML5 video.
      </video>
      <figcaption className="label">
        {state === "failed" ? "Embed unavailable · showing the local recording" : "Demo recording"}
      </figcaption>
    </figure>
  );
}
