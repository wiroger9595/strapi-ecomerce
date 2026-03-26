'use client';

import type { EditorBlock } from './SiteEditor';
import { CategoryBadge } from './SiteEditor';

interface Props {
  blocks: EditorBlock[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onDelete: (index: number) => void;
}

export function SectionList({ blocks, selectedIndex, onSelect, onMoveUp, onMoveDown, onDelete }: Props) {
  if (blocks.length === 0) {
    return (
      <p className="text-xs text-center py-4" style={{ color: '#8E8EA9' }}>
        尚無區塊，點擊下方新增
      </p>
    );
  }

  return (
    <>
      {blocks.map((block, index) => {
        const isSelected = index === selectedIndex;
        return (
          <div
            key={block._key}
            onClick={() => onSelect(index)}
            className="group relative flex items-center gap-2.5 px-3 py-2.5 rounded-sm cursor-pointer"
            style={{
              background: isSelected ? '#EAE9FF' : 'transparent',
              border: `1px solid ${isSelected ? '#C0BFFF' : 'transparent'}`,
            }}
          >
            <span
              className="w-5 h-5 rounded-sm text-xs font-bold flex items-center justify-center shrink-0"
              style={{
                background: isSelected ? '#4945FF' : '#DCDCE4',
                color: isSelected ? 'white' : '#666687',
              }}
            >
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p
                className="text-xs font-medium truncate"
                style={{ color: isSelected ? '#4945FF' : '#32324D' }}
              >
                {block.materialName || block.materialCategory}
              </p>
              <div className="mt-1">
                <CategoryBadge category={block.materialCategory} />
              </div>
            </div>

            {/* Actions on hover */}
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 shrink-0">
              <button
                onClick={e => { e.stopPropagation(); onMoveUp(index); }}
                disabled={index === 0}
                className="p-1 rounded disabled:opacity-20"
                style={{ color: '#666687' }}
                title="上移"
              >
                <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M18 15l-6-6-6 6"/>
                </svg>
              </button>
              <button
                onClick={e => { e.stopPropagation(); onMoveDown(index); }}
                disabled={index === blocks.length - 1}
                className="p-1 rounded disabled:opacity-20"
                style={{ color: '#666687' }}
                title="下移"
              >
                <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
              <button
                onClick={e => {
                  e.stopPropagation();
                  if (confirm('確定刪除此區塊？')) onDelete(index);
                }}
                className="p-1 rounded"
                style={{ color: '#D02B20' }}
                title="刪除"
              >
                <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}
