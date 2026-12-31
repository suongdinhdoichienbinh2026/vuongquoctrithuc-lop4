import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeBadgeProps {
  url: string;
  sizePx?: number;
  fgColor?: string;
  label?: string;
  className?: string;
}

/**
 * Generates a crisp high-DPI offline QR code PNG data URL (zero network calls,
 * zero dangerouslySetInnerHTML) suitable for A4 printouts and mobile scanning.
 */
export const QrCodeBadge: React.FC<QrCodeBadgeProps> = ({
  url,
  sizePx = 76,
  fgColor = '#1E1B4B',
  label = 'Mã QR nghe bài tiếng Anh',
  className = '',
}) => {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: Math.max(240, sizePx * 3),
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: fgColor,
        light: '#FFFFFF',
      },
    })
      .then((encoded) => {
        if (active) setDataUrl(encoded);
      })
      .catch(() => {
        if (active) setDataUrl(null);
      });

    return () => {
      active = false;
    };
  }, [url, sizePx, fgColor]);

  if (!dataUrl) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border-2 border-indigo-200 bg-white text-[10px] font-bold text-indigo-700 ${className}`}
        style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
        aria-label={label}
      >
        QR
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      alt={label}
      width={sizePx}
      height={sizePx}
      className={`block rounded-lg border-2 border-indigo-200 bg-white p-1 ${className}`}
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    />
  );
};
