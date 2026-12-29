import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { clearChunkReloadGuard, isDynamicImportError } from '../utils/lazyWithRetry';

interface State {
  hasError: boolean;
  message: string;
  isModuleFetchError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '', isModuleFetchError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Đã xảy ra lỗi ngoài ý muốn.',
      isModuleFetchError: isDynamicImportError(error),
    };
  }

  componentDidCatch(error: Error) {
    console.error('App ErrorBoundary caught:', error);
  }

  handleReset = () => {
    clearChunkReloadGuard();
    this.setState({ hasError: false, message: '', isModuleFetchError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-6">
          <div className="max-w-lg w-full game-surface rounded-2xl p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 mb-2">
              {this.state.isModuleFetchError
                ? 'Ứng dụng vừa được cập nhật'
                : 'Hệ thống tạm thời gián đoạn'}
            </h1>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {this.state.isModuleFetchError
                ? 'Kết nối mạng vừa gián đoạn hoặc có phiên bản mới. Tiến độ học tập của con vẫn được giữ an toàn — vui lòng tải lại để mở trang mới nhất.'
                : 'Tiến độ học tập cục bộ của con vẫn được giữ an toàn. Vui lòng tải lại trang để tiếp tục.'}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold game-btn-primary cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tải lại ứng dụng</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
