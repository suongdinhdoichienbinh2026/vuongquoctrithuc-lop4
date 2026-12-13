import React, { useState } from 'react';
import { Download, Share, PlusSquare, X, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
  fullWidth?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  fullWidth = false,
}) => {
  const { isInstallable, isInstalled, isIOS, installApp } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Never show once already running in installed standalone mode
  if (isInstalled) return null;
  if (!isInstallable && !isIOS) return null;

  const handleClick = () => {
    if (isInstallable) {
      void installApp();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-900 font-bold transition-colors cursor-pointer whitespace-nowrap ${
          fullWidth
            ? 'w-full px-4 py-3 text-base'
            : compact
              ? 'min-h-[38px] px-3 py-1.5 text-xs sm:text-sm'
              : 'min-h-[42px] px-3.5 py-2 text-sm'
        }`}
        title="Cài Vương Quốc Tri Thức ra màn hình chính như ứng dụng"
      >
        <Download className="w-4 h-4 shrink-0 text-sky-700" />
        <span>Cài ứng dụng</span>
      </button>

      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-pwa-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border-2 border-sky-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h2
                    id="ios-pwa-guide-title"
                    className="font-display text-lg font-extrabold text-slate-950"
                  >
                    Cài đặt lên màn hình chính
                  </h2>
                  <p className="text-xs font-semibold text-slate-600">
                    Hướng dẫn cho iPhone / iPad (Safari)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Đóng hướng dẫn"
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-3 text-sm text-slate-800 font-medium">
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>
                  Chạm vào nút{' '}
                  <strong className="inline-flex items-center gap-1 text-sky-800">
                    <Share className="w-3.5 h-3.5" />
                    Chia sẻ
                  </strong>{' '}
                  trên thanh công cụ trình duyệt Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  Cuộn xuống và chọn{' '}
                  <strong className="inline-flex items-center gap-1 text-sky-800">
                    <PlusSquare className="w-3.5 h-3.5" />
                    Thêm vào MH chính
                  </strong>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>
                  Chạm <strong>Thêm</strong> ở góc trên bên phải để mở Vương Quốc Tri Thức toàn màn hình như ứng dụng riêng!
                </span>
              </li>
            </ol>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold cursor-pointer"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
