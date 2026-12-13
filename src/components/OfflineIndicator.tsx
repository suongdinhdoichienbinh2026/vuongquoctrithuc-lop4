import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-amber-950/95 text-amber-50 border border-amber-400/50 shadow-xl text-xs sm:text-sm font-bold backdrop-blur-xs"
    >
      <WifiOff className="w-4 h-4 text-amber-300 shrink-0" />
      <span>Đang ngoại tuyến — Ứng dụng dùng dữ liệu đã lưu tạm và sẽ đồng bộ khi có mạng.</span>
    </div>
  );
};
