import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Grid, Highlighter, Pencil, RotateCcw, Trash2, X } from 'lucide-react';

interface MathScratchpadDrawerProps {
  open: boolean;
  questionKey: string;
  questionTitle?: string;
  onClose: () => void;
}

type ToolMode = 'pen' | 'highlighter' | 'eraser';

const INK_COLORS = [
  { id: 'slate', hex: '#0F172A', label: 'Đen' },
  { id: 'blue', hex: '#0284C7', label: 'Xanh dương' },
  { id: 'red', hex: '#DC2626', label: 'Đỏ' },
  { id: 'green', hex: '#059669', label: 'Xanh lá' },
] as const;

export const MathScratchpadDrawer: React.FC<MathScratchpadDrawerProps> = ({
  open,
  questionKey,
  questionTitle,
  onClose,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<string[]>([]);

  const [tool, setTool] = useState<ToolMode>('pen');
  const [color, setColor] = useState<string>('#0F172A');
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [historyCount, setHistoryCount] = useState<number>(0);

  // Store scratchpad snapshots per question in memory so switching questions preserves work
  const snapshotsByQuestionRef = useRef<Record<string, string>>({});

  const initCanvasSurface = useCallback((snapshotUrl?: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(320, Math.floor(rect.width));
    const height = Math.max(260, Math.floor(rect.height));

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (snapshotUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
      };
      img.src = snapshotUrl;
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const saved = snapshotsByQuestionRef.current[questionKey];
    historyRef.current = saved ? [saved] : [];
    setHistoryCount(historyRef.current.length);
    const raf = window.requestAnimationFrame(() => initCanvasSurface(saved));
    return () => window.cancelAnimationFrame(raf);
  }, [initCanvasSurface, open, questionKey]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    snapshotsByQuestionRef.current[questionKey] = url;
    historyRef.current = [...historyRef.current.slice(-14), url];
    setHistoryCount(historyRef.current.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPointerPos(e);
    lastPointRef.current = pt;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.arc(
      pt.x,
      pt.y,
      tool === 'eraser' ? 10 : tool === 'highlighter' ? 8 : 1.5,
      0,
      Math.PI * 2,
    );
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,1)';
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = color;
    }
    ctx.fill();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const pt = getPointerPos(e);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 22;
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 16;
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = color;
    }

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) ctx.globalCompositeOperation = 'source-over';
    pushSnapshot();
  };

  const handleUndo = () => {
    if (historyRef.current.length <= 1) {
      handleClear();
      return;
    }
    const nextHistory = historyRef.current.slice(0, -1);
    historyRef.current = nextHistory;
    setHistoryCount(nextHistory.length);
    const prevSnapshot = nextHistory[nextHistory.length - 1];
    snapshotsByQuestionRef.current[questionKey] = prevSnapshot;
    initCanvasSurface(prevSnapshot);
  };

  const handleClear = () => {
    historyRef.current = [];
    setHistoryCount(0);
    delete snapshotsByQuestionRef.current[questionKey];
    initCanvasSurface(undefined);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Bảng nháp tính toán"
      className="fixed inset-x-0 bottom-0 sm:inset-x-auto sm:right-5 sm:bottom-5 z-50 sm:w-[540px] max-w-full bg-white border-2 border-sky-200 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
    >
      <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-display text-sm font-extrabold truncate">
            Bảng nháp tính toán
          </p>
          {questionTitle && (
            <p className="text-[11px] text-slate-300 truncate">{questionTitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng bảng nháp"
          className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scratchpad Toolbar */}
      <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => setTool('pen')}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              tool === 'pen' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Bút</span>
          </button>
          <button
            type="button"
            onClick={() => setTool('highlighter')}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              tool === 'highlighter'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Highlighter className="w-3.5 h-3.5" />
            <span>Đánh dấu</span>
          </button>
          <button
            type="button"
            onClick={() => setTool('eraser')}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              tool === 'eraser' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Tẩy</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {INK_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setColor(c.hex);
                setTool('pen');
              }}
              title={c.label}
              aria-label={`Chọn mực ${c.label}`}
              className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                color === c.hex && tool === 'pen'
                  ? 'ring-2 ring-offset-2 ring-sky-500 scale-110'
                  : 'opacity-80 hover:opacity-100'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            title="Bật/tắt ô li vở toán"
            className={`p-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
              showGrid
                ? 'bg-sky-50 border-sky-300 text-sky-800'
                : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleUndo}
            disabled={historyCount === 0}
            title="Hoàn tác nét vừa vẽ"
            className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleClear}
            title="Xóa sạch nháp"
            className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Drawing Canvas */}
      <div
        className="relative w-full h-[300px] sm:h-[340px] bg-white select-none touch-none"
        style={
          showGrid
            ? {
                backgroundImage:
                  'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }
            : undefined
        }
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-full block cursor-crosshair"
        />
      </div>

      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
        <span>Dùng chuột, bút cảm ứng hoặc ngón tay để đặt tính nháp</span>
        <span>Tự lưu theo từng câu hỏi</span>
      </div>
    </div>
  );
};
