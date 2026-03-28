'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { EditorBlock } from './SiteEditor';
import { CategoryBadge } from './SiteEditor';

interface Props {
  blocks: EditorBlock[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  onDelete: (index: number) => void;
}

export function SectionList({ blocks, selectedIndex, onSelect, onDelete }: Props) {
  if (blocks.length === 0) {
    return (
      <p className="text-xs text-center py-4" style={{ color: '#8E8EA9' }}>
        尚無區塊，點擊下方新增
      </p>
    );
  }

  return (
    <>
      {blocks.map((block, index) => (
        <SortableItem
          key={block._key}
          block={block}
          index={index}
          isSelected={index === selectedIndex}
          onSelect={() => onSelect(index)}
          onDelete={() => {
            if (confirm('確定刪除此區塊？')) onDelete(index);
          }}
        />
      ))}
    </>
  );
}

function SortableItem({
  block,
  index,
  isSelected,
  onSelect,
  onDelete,
}: {
  block: EditorBlock;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block._key,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        background: isSelected ? '#EAE9FF' : 'transparent',
        border: `1px solid ${isSelected ? '#C0BFFF' : 'transparent'}`,
      }}
      onClick={onSelect}
      className="group flex items-center gap-2 px-2 py-2 rounded-sm cursor-pointer mb-1"
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="shrink-0 cursor-grab active:cursor-grabbing p-1 rounded"
        style={{ color: '#8E8EA9', touchAction: 'none' }}
        onClick={e => e.stopPropagation()}
        title="拖曳排序"
      >
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
          <circle cx="9" cy="5" r="1.5"/><circle cx="15" cy="5" r="1.5"/>
          <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
          <circle cx="9" cy="19" r="1.5"/><circle cx="15" cy="19" r="1.5"/>
        </svg>
      </button>

      {/* Number badge */}
      <span
        className="w-5 h-5 rounded-sm text-xs font-bold flex items-center justify-center shrink-0"
        style={{
          background: isSelected ? '#4945FF' : '#DCDCE4',
          color: isSelected ? 'white' : '#666687',
        }}
      >
        {index + 1}
      </span>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium truncate" style={{ color: isSelected ? '#4945FF' : '#32324D' }}>
          {block.materialName || block.materialCategory}
        </p>
        <div className="mt-0.5">
          <CategoryBadge category={block.materialCategory} />
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={e => { e.stopPropagation(); onDelete(); }}
        className="opacity-0 group-hover:opacity-100 p-1 rounded shrink-0 transition-opacity"
        style={{ color: '#D02B20' }}
        title="刪除"
      >
        <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>
  );
}
