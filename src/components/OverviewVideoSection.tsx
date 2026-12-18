import { useState } from 'react';
import { ExternalLink, FileDown, PlayCircle } from 'lucide-react';
import {
  PITCH_VIDEO_DOWNLOAD_URL,
  PITCH_VIDEO_FILENAME,
  PITCH_VIDEO_URL,
} from '../data/mediaAssets';

export function OverviewVideoSection({ surface = '' }: { surface?: string }) {
  const [videoError, setVideoError] = useState(false);

  return (
    <section
      className={`dossier-prose dossier-sheet space-y-5 ${surface}`}
      data-overview-video="true"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-[#2A2E4D]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#C2410C] dark:text-[#FF8E72]">
            <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Executive Video Briefing</span>
          </div>
          <h2 className="mt-1">Watch the Ansanm DXM &amp; Mahaut Experience Overview</h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1">
            Executive walkthrough of the four-pillar consortium, 120-day launch window, dual
            visitor + year-round resident engine, and Phase 0 discovery proposal (
            {PITCH_VIDEO_FILENAME}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={PITCH_VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-[#2A2E4D] bg-[#F8FAFC] dark:bg-[#101324] text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#5B4BCC] transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open in New Tab</span>
          </a>
          <a
            href={PITCH_VIDEO_DOWNLOAD_URL}
            download={PITCH_VIDEO_FILENAME}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-[#5B4BCC] hover:bg-[#4B3CB8] border border-[#5B4BCC] shadow-sm transition-all"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download Video</span>
          </a>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-[#2A2E4D] bg-[#0B0E1E] shadow-md">
        {videoError ? (
          <div className="aspect-video w-full flex flex-col items-center justify-center gap-3 text-center text-slate-200 p-8">
            <p className="text-sm font-semibold">
              Unable to stream the overview video inline in this browser context.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <a
                href={PITCH_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20"
              >
                Open Video in New Tab
              </a>
              <a
                href={PITCH_VIDEO_DOWNLOAD_URL}
                download={PITCH_VIDEO_FILENAME}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#5B4BCC] text-white"
              >
                Download Video MP4
              </a>
            </div>
          </div>
        ) : (
          <video
            controls
            preload="metadata"
            playsInline
            onError={() => setVideoError(true)}
            aria-label="Ansanm DXM & The Mahaut Experience Executive Overview Video"
            className="w-full aspect-video block bg-[#0B0E1E]"
          >
            <source src={PITCH_VIDEO_URL} type="video/mp4" />
            Your browser does not support embedded MP4 playback.{' '}
            <a href={PITCH_VIDEO_URL} target="_blank" rel="noopener noreferrer">
              Open video directly
            </a>
            .
          </video>
        )}
      </div>
    </section>
  );
}
