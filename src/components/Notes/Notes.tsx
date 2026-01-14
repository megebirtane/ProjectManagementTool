import { useState } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useStore } from '../../store/useStore';

type ViewMode = 'edit' | 'preview';

export function Notes() {
  const notes = useStore((s) => s.notes);
  const setNotes = useStore((s) => s.setNotes);
  const [viewMode, setViewMode] = useState<ViewMode>('edit');

  return (
    <div className="h-full flex flex-col">
      {/* Header with mode toggle */}
      <div className="shrink-0 h-12 px-4 flex items-center justify-between border-b border-border-subtle">
        <span className="text-[11px] uppercase tracking-widest text-text-muted font-medium">
          scratchpad
        </span>

        {/* Toggle pills */}
        <div className="flex bg-surface rounded-sm p-0.5">
          <button
            onClick={() => setViewMode('edit')}
            className={`
              px-2.5 py-1 text-[11px] rounded-sm
              transition-all duration-150
              ${viewMode === 'edit'
                ? 'bg-elevated text-text shadow-sm'
                : 'text-text-muted hover:text-text'
              }
            `}
          >
            edit
          </button>
          <button
            onClick={() => setViewMode('preview')}
            className={`
              px-2.5 py-1 text-[11px] rounded-sm
              transition-all duration-150
              ${viewMode === 'preview'
                ? 'bg-elevated text-text shadow-sm'
                : 'text-text-muted hover:text-text'
              }
            `}
          >
            view
          </button>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-hidden">
        {viewMode === 'edit' ? (
          <div className="h-full relative">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={`# Notes

Write anything here...

Supports **markdown**:
- Lists
- \`code\`
- [links](url)
- > quotes`}
              className="
                absolute inset-0
                w-full h-full
                p-4
                bg-transparent
                text-[13px] text-text leading-relaxed
                placeholder:text-text-muted/40
                resize-none
                focus:outline-none
              "
              spellCheck={false}
            />

            {/* Line count */}
            <div className="absolute bottom-3 right-3 text-[10px] text-text-muted/40 tabular-nums">
              {notes.split('\n').length} lines
            </div>
          </div>
        ) : (
          <div className="h-full overflow-y-auto p-4">
            {notes ? (
              <div className="prose-custom animate-fade-in">
                <Markdown remarkPlugins={[remarkGfm]}>
                  {notes}
                </Markdown>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-text-muted">
                <div className="w-8 h-8 border border-dashed border-border rounded-sm flex items-center justify-center mb-3">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 3h8M3 7h5M3 11h6" />
                  </svg>
                </div>
                <span className="text-[11px] uppercase tracking-wider">nothing to preview</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Subtle bottom border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
    </div>
  );
}
