import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn } from 'lucide-react';
import { getSafeMediaUrl } from '../../utils/safeUrl';

interface ImageZoomModalProps {
  imageUrl: string | null;
  caption?: string;
  onClose: () => void;
}

export const ImageZoomModal: React.FC<ImageZoomModalProps> = ({
  imageUrl,
  caption,
  onClose,
}) => {
  const safeImageUrl = getSafeMediaUrl(imageUrl);

  useEffect(() => {
    if (!safeImageUrl) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [safeImageUrl, onClose]);

  if (!safeImageUrl || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || 'Phóng to hình minh họa'}
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full flex flex-col items-center gap-3"
      >
        <div className="w-full flex items-center justify-between gap-3 text-white">
          <div className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-100">
            <ZoomIn className="w-5 h-5 text-sky-300 shrink-0" />
            <span>{caption || 'Hình minh họa phóng to'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-bold cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Đóng (Esc)</span>
          </button>
        </div>

        <div className="w-full flex items-center justify-center rounded-2xl bg-white p-3 sm:p-5 shadow-2xl border-2 border-slate-200 max-h-[82vh] overflow-auto">
          <img
            src={safeImageUrl}
            alt={caption || 'Hình minh họa phóng to'}
            referrerPolicy="no-referrer"
            className="w-auto max-w-full min-h-[260px] sm:min-h-[380px] max-h-[74vh] object-contain rounded-xl"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
};
