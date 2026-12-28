import React from 'react';
import { Play, Trash2, X } from 'lucide-react';
import { SavedSession, SubjectMeta } from '../../../types/curriculum';
import {
  getSemesterShortLabel,
  resolveAttemptSemester,
  SemesterLookupMaps,
} from '../../../utils/semesterUtils';
import { audioManager } from '../../../game/audioManager';

interface SavedDraftsModalProps {
  open: boolean;
  draftSessions: SavedSession[];
  subjects: SubjectMeta[];
  semesterLookup: SemesterLookupMaps;
  onClose: () => void;
  onResumeSession: (session: SavedSession) => void;
  onDeleteDraft?: (sessionId: string) => void;
}

export const SavedDraftsModal: React.FC<SavedDraftsModalProps> = ({
  open,
  draftSessions,
  subjects,
  semesterLookup,
  onClose,
  onResumeSession,
  onDeleteDraft,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Danh sách bài đang lưu dở"
        className="w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-extrabold text-slate-900">
              Bài đang lưu dở ({draftSessions.length})
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Chọn bài để con làm tiếp hoặc xóa bớt các bài cũ không cần giữ nữa.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách bài đang dở"
            className="w-10 h-10 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-2.5">
          {draftSessions.length === 0 ? (
            <p className="text-sm text-slate-600 text-center py-8">
              Hiện không còn bài nào đang lưu dở.
            </p>
          ) : (
            draftSessions.map((draft) => {
              const subj = subjects.find((s) => s.id === draft.subjectId);
              const sem = resolveAttemptSemester(
                { targetId: draft.targetId, targetType: draft.mode, title: draft.targetTitle },
                semesterLookup,
              );
              const semShort = getSemesterShortLabel(sem);
              const totalQ = Math.max(1, draft.questionIds.length);
              const answeredQ = Object.keys(draft.answers ?? {}).length;
              return (
                <div
                  key={draft.sessionId}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-500 truncate tabular-nums">
                      {subj?.name ?? draft.subjectId}
                      {semShort ? ` · ${semShort}` : ''}
                      {' · '}
                      Đã làm {answeredQ}/{totalQ} câu
                    </p>
                    <p
                      className="font-display text-sm font-extrabold text-slate-900 truncate mt-0.5"
                      title={draft.targetTitle}
                    >
                      {draft.targetTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.play('click');
                        onClose();
                        onResumeSession(draft);
                      }}
                      className="inline-flex items-center gap-1 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{draft.studyMode === 'mock_exam' ? 'Thi tiếp' : 'Làm tiếp'}</span>
                    </button>
                    {onDeleteDraft && (
                      <button
                        type="button"
                        onClick={() => {
                          audioManager.play('click');
                          onDeleteDraft(draft.sessionId);
                        }}
                        title="Xóa bài lưu dở này"
                        aria-label={`Xóa bài lưu dở ${draft.targetTitle}`}
                        className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
