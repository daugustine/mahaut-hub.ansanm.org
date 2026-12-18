import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileDown,
  Loader2,
  Maximize2,
  Minimize2,
  Presentation,
} from 'lucide-react';
import {
  PRESENTATION_PDF_DOWNLOAD_URL,
  PRESENTATION_PDF_FILENAME,
  PRESENTATION_PDF_URL,
} from '../data/mediaAssets';

export function PresentationDeckViewer({ surface = '' }: { surface?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<any>(null);

  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resizeTick, setResizeTick] = useState(0);

  // Load PDF document lazily on the client
  useEffect(() => {
    let cancelled = false;
    let loadedDoc: any = null;

    (async () => {
      try {
        setLoading(true);
        setLoadError(false);
        const [pdfjs, workerMod] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ]);
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default;
        const loadingTask = pdfjs.getDocument({
          url: PRESENTATION_PDF_URL,
          disableRange: true,
          disableAutoFetch: false,
        });
        loadedDoc = await loadingTask.promise;
        if (cancelled) {
          loadedDoc?.destroy?.();
          return;
        }
        pdfDocRef.current = loadedDoc;
        setNumPages(loadedDoc.numPages);
        setPageNumber(1);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setLoadError(true);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      pdfDocRef.current = null;
      loadedDoc?.destroy?.();
    };
  }, []);

  // Re-render crisply when container width or fullscreen changes
  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let frame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setResizeTick((t) => t + 1));
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Render active slide onto high-DPI canvas
  useEffect(() => {
    const pdfDoc = pdfDocRef.current;
    const canvas = canvasRef.current;
    const wrap = canvasWrapRef.current;
    if (!pdfDoc || !canvas || !wrap || numPages === 0) return;

    let cancelled = false;
    let renderTask: any = null;

    (async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const unscaled = page.getViewport({ scale: 1 });
        const targetWidth = Math.max(wrap.clientWidth, 320);
        const cssScale = targetWidth / unscaled.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2.25);
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(unscaled.width * cssScale)}px`;
        canvas.style.height = `${Math.floor(unscaled.height * cssScale)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        renderTask = page.render({ canvasContext: ctx, viewport: renderViewport });
        await renderTask.promise;
      } catch {
        // Ignore cancelled render tasks when flipping slides rapidly
      }
    })();

    return () => {
      cancelled = true;
      renderTask?.cancel?.();
    };
  }, [pageNumber, numPages, resizeTick, isFullscreen]);

  const goPrev = useCallback(() => {
    setPageNumber((p) => Math.max(1, p - 1));
  }, []);

  const goNext = useCallback(() => {
    setPageNumber((p) => (numPages > 0 ? Math.min(numPages, p + 1) : p));
  }, [numPages]);

  const toggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  }, []);

  return (
    <section
      className={`dossier-prose dossier-sheet space-y-5 ${surface}`}
      data-presentation-deck="true"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-[#2A2E4D]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#5B4BCC] dark:text-[#A59BFF]">
            <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ansanm DXM Strategic Roadmap Deck</span>
          </div>
          <h2 className="mt-1">Partner Slide Deck — Flip Through Slides or Download</h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1">
            24-slide executive presentation companion covering the Four-Pillar Consortium, 120-Day
            Launch Window, Sovereign DXP Architecture, and Phase 0 Discovery Proposal (
            {PRESENTATION_PDF_FILENAME}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={PRESENTATION_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-[#2A2E4D] bg-[#F8FAFC] dark:bg-[#101324] text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#5B4BCC] transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open PDF</span>
          </a>
          <a
            href={PRESENTATION_PDF_DOWNLOAD_URL}
            download={PRESENTATION_PDF_FILENAME}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-[#5B4BCC] hover:bg-[#4B3CB8] border border-[#5B4BCC] shadow-sm transition-all"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download Presentation</span>
          </a>
        </div>
      </div>

      {/* Interactive Slide Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        aria-label="Interactive partner presentation slide viewer. Use Left and Right arrow keys to change slides."
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goPrev();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            goNext();
          }
        }}
        className={`rounded-2xl overflow-hidden border border-slate-200 dark:border-[#2A2E4D] bg-[#0B0E1E] shadow-md flex flex-col ${
          isFullscreen ? 'justify-center p-4' : ''
        }`}
      >
        <div
          ref={canvasWrapRef}
          className="relative w-full min-h-[240px] sm:min-h-[420px] flex items-center justify-center bg-[#0B0E1E] select-none"
        >
          {loading && (
            <div className="aspect-video w-full flex flex-col items-center justify-center gap-3 text-slate-300 p-8">
              <Loader2 className="w-7 h-7 animate-spin text-[#8B7FFF]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold">
                Loading presentation slides&hellip;
              </span>
            </div>
          )}

          {loadError && !loading && (
            <div className="aspect-video w-full flex flex-col items-center justify-center gap-3 text-center text-slate-200 p-8">
              <p className="text-sm font-semibold">
                Unable to preview slides inline in this browser context.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <a
                  href={PRESENTATION_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20"
                >
                  Open Presentation in New Tab
                </a>
                <a
                  href={PRESENTATION_PDF_DOWNLOAD_URL}
                  download={PRESENTATION_PDF_FILENAME}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#5B4BCC] text-white"
                >
                  Download Presentation PDF
                </a>
              </div>
            </div>
          )}

          <canvas
            ref={canvasRef}
            className={loading || loadError ? 'hidden' : 'block max-w-full h-auto mx-auto'}
          />

          {!loading && !loadError && numPages > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                disabled={pageNumber <= 1}
                aria-label="Previous slide"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center bg-[#0F172A]/75 hover:bg-[#5B4BCC] text-white border border-white/20 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={pageNumber >= numPages}
                aria-label="Next slide"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center bg-[#0F172A]/75 hover:bg-[#5B4BCC] text-white border border-white/20 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Slide Controls Bar */}
        {!loadError && (
          <div className="px-4 py-3 bg-[#11162B] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-slate-200">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={loading || pageNumber <= 1}
                aria-label="Previous slide"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white/8 hover:bg-white/16 border border-white/15 disabled:opacity-35 disabled:pointer-events-none transition-all"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={loading || numPages === 0 || pageNumber >= numPages}
                aria-label="Next slide"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white/8 hover:bg-white/16 border border-white/15 disabled:opacity-35 disabled:pointer-events-none transition-all"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-xs font-bold tracking-wide text-slate-300">
              {numPages > 0 ? `Slide ${pageNumber} of ${numPages}` : 'Loading deck...'}
            </div>

            <div className="flex items-center gap-2">
              {numPages > 1 && (
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="sr-only">Jump to slide</span>
                  <select
                    aria-label="Jump to slide"
                    value={pageNumber}
                    onChange={(e) => setPageNumber(Number(e.target.value))}
                    className="rounded-lg bg-[#1A203D] border border-white/15 px-2 py-1 text-xs font-semibold text-white"
                  >
                    {Array.from({ length: numPages }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Slide {i + 1}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen slides'}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen slides'}
                className="p-1.5 rounded-xl bg-white/8 hover:bg-white/16 border border-white/15 text-slate-200 transition-all"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
