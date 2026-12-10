import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Download, Share2, X } from 'lucide-react';
import MediaThumb from './MediaThumb';
import DownloadStatus from './DownloadStatus';
import { useMediaUrl } from './useGallery';
import { altText, getUrl, thumbSrc } from '../../services/galleryService';
import { formatDate } from '../../services/galleryNames';

const arrow =
  'absolute top-1/2 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-navy-700 text-cream transition-colors duration-150 hover:bg-navy-600 disabled:opacity-30';

const Stage = ({ item }) => {
  const { url, failed } = useMediaUrl(item);
  const [broken, setBroken] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || (broken && !item.isVideo)) {
    return <p className="text-center text-muted-soft">This file could not be loaded. Please try again.</p>;
  }
  if (broken) {
    return <p className="max-w-sm text-center text-muted-soft">This video cannot play in this browser. Use Download to watch it on your device.</p>;
  }
  if (!url) return <p className="text-muted-soft">Loading</p>;

  if (item.isVideo) {
    return (
      <video
        src={url}
        controls
        playsInline
        preload="metadata"
        poster={item.thumb ? thumbSrc(item, 800) : undefined}
        aria-label={altText(item)}
        onError={() => setBroken(true)}
        // Some browsers play only the sound of an unsupported video and report no picture
        onLoadedMetadata={(event) => event.target.videoWidth === 0 && setBroken(true)}
        className="max-h-full max-w-full rounded-[18px]"
      />
    );
  }

  return (
    <>
      {!loaded && <p className="absolute text-muted-soft">Loading</p>}
      <img
        src={url}
        alt={altText(item)}
        onLoad={() => setLoaded(true)}
        onError={() => setBroken(true)}
        className="relative max-h-full max-w-full rounded-[18px] object-contain"
      />
    </>
  );
};

const MediaViewer = ({ items, item, onShow, onClose, onDownload, shareUrl, status, onClearStatus }) => {
  const index = items.findIndex((entry) => entry.key === item.key);
  const previous = items[index - 1];
  const next = items[index + 1];

  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const stripRef = useRef(null);
  const touchStart = useRef(null);
  const openedKey = useRef(item.key);
  const [shareNote, setShareNote] = useState({ key: null, text: '' });

  // Lock page scroll, move focus in, and give it back to the tile on close
  useEffect(() => {
    const trigger = document.activeElement;
    const page = document.getElementById('root');
    const overflow = document.body.style.overflow;
    const key = openedKey.current;
    document.body.style.overflow = 'hidden';
    page.inert = true;
    closeRef.current.focus();

    return () => {
      document.body.style.overflow = overflow;
      page.inert = false;
      const tile = trigger && trigger !== document.body && trigger.isConnected
        ? trigger
        : [...document.querySelectorAll('[data-media-key]')].find((el) => el.dataset.mediaKey === key);
      tile?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      // Arrow keys keep seeking while the video player has focus
      if (event.target.tagName !== 'VIDEO') {
        if (event.key === 'ArrowLeft' && previous) {
          event.preventDefault();
          onShow(previous);
        }
        if (event.key === 'ArrowRight' && next) {
          event.preventDefault();
          onShow(next);
        }
      }
      if (event.key === 'Tab') {
        const focusable = [...dialogRef.current.querySelectorAll('button:not([disabled]), a[href], video')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const inside = dialogRef.current.contains(document.activeElement);
        if (event.shiftKey && (!inside || document.activeElement === first)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (!inside || document.activeElement === last)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [previous, next, onShow, onClose]);

  // Keep the current thumbnail in view
  useEffect(() => {
    const strip = stripRef.current;
    const current = strip.querySelector('[aria-current="true"]');
    if (current) strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + current.clientWidth / 2;
  }, [item.key]);

  // Preload the neighbouring photos
  useEffect(() => {
    [previous, next]
      .filter((entry) => entry && !entry.isVideo)
      .forEach((entry) => {
        getUrl(entry)
          .then((url) => {
            new window.Image().src = url;
          })
          .catch(() => {});
      });
  }, [previous, next]);

  const share = async () => {
    const note = (text) => setShareNote({ key: item.key, text });
    if (navigator.share) {
      try {
        await navigator.share({ title: `KASA Church: ${item.albumName}`, url: shareUrl });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      note('Link copied');
    } catch {
      note('The link could not be copied. Copy it from the address bar.');
    }
  };

  const onTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const onTouchEnd = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const x = event.changedTouches[0].clientX - start.x;
    const y = event.changedTouches[0].clientY - start.y;
    if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y)) return;
    if (x < 0 && next) onShow(next);
    if (x > 0 && previous) onShow(previous);
  };

  const date = formatDate(item.date);
  const position = `${item.isVideo ? 'Video' : 'Photo'} ${index + 1} of ${items.length}`;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.albumName} viewer`}
      className="fixed inset-0 z-[100] flex flex-col bg-navy-900 text-cream"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <h2 className="truncate font-serif text-2xl font-semibold">{item.albumName}</h2>
          <p aria-live="polite" className="text-sm text-muted-soft">
            {position}
            {date && ` · ${date}`}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span role="status" className="text-sm text-muted-soft">
            {shareNote.key === item.key ? shareNote.text : ''}
          </span>
          <button
            type="button"
            onClick={share}
            aria-label="Share"
            className="flex h-[46px] min-w-[46px] items-center justify-center gap-2 rounded-full border border-cream/50 text-sm font-semibold hover:border-gold hover:text-gold sm:px-5"
          >
            <Share2 size={18} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button
            type="button"
            onClick={() => onDownload(item)}
            aria-label="Download"
            className="flex h-[46px] min-w-[46px] items-center justify-center gap-2 rounded-full bg-gold text-sm font-semibold text-navy sm:px-5"
          >
            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Download</span>
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-navy-700 hover:bg-navy-600"
          >
            <X size={22} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="absolute inset-0 flex items-center justify-center px-3 py-2 sm:px-24">
          {/* The key resets loading state and stops a playing video when moving on */}
          <Stage key={item.key} item={item} />
        </div>
        <button type="button" onClick={() => onShow(previous)} disabled={!previous} aria-label="Previous" className={`${arrow} left-2 sm:left-5`}>
          <ChevronLeft size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => onShow(next)} disabled={!next} aria-label="Next" className={`${arrow} right-2 sm:right-5`}>
          <ChevronRight size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <ul ref={stripRef} className="relative flex shrink-0 gap-3 overflow-x-auto px-4 py-3">
        {items.map((entry) => {
          const current = entry.key === item.key;
          return (
            <li key={entry.key} className="shrink-0 first:ml-auto last:mr-auto">
              <button
                type="button"
                onClick={() => onShow(entry)}
                aria-current={current}
                aria-label={`Show ${altText(entry)}`}
                className={`block h-16 w-[88px] overflow-hidden rounded-[10px] bg-navy-700 transition-opacity duration-150 ${
                  current ? 'opacity-100 ring-[3px] ring-gold ring-offset-2 ring-offset-navy-900' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <MediaThumb item={entry} alt="" sizes="88px" className="h-full w-full object-cover" />
              </button>
            </li>
          );
        })}
      </ul>

      <DownloadStatus status={status} onClose={onClearStatus} />
    </div>,
    document.body,
  );
};

export default MediaViewer;
