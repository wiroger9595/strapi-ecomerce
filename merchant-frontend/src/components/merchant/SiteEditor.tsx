'use client';

import { useState, useTransition, useEffect } from 'react';
import Link from 'next/link';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { updateSiteAction } from '@/actions/site';
import { getTemplateLabel, getTemplateColor, getDefaultContent } from '@/lib/templateRegistry';
import type {
  MerchantSiteData,
  MerchantData,
  MaterialData,
  ThemeConfig,
  MaterialCategory,
} from '@/lib/strapi';
import { SectionList } from './SectionList';
import { ContentForm } from './ContentForm';
import { MaterialPickerModal } from './MaterialPickerModal';
import { ThemePanel } from './ThemePanel';
import { SeoPanel, type SeoConfig } from './SeoPanel';
import { TrackingPanel, type TrackingConfig } from './TrackingPanel';
import { LivePreview } from './LivePreview';

export interface EditorBlock {
  _key: string;
  materialDocumentId: string;
  materialName: string;
  materialCategory: MaterialCategory;
  materialThumbnailUrl?: string;
  content: Record<string, unknown>;
  images: { id: number; url: string }[];
}

interface Props {
  site: MerchantSiteData;
  merchant: MerchantData;
  materials: MaterialData[];
}

export function SiteEditor({ site, merchant, materials }: Props) {
  const [blocks, setBlocks] = useState<EditorBlock[]>(() =>
    (site.sections ?? []).map((block, i) => ({
      _key: `block-${i}-${block.id}`,
      materialDocumentId: block.material?.documentId ?? '',
      materialName: block.material?.Name ?? '',
      materialCategory: (block.material?.Category ?? 'Hero') as MaterialCategory,
      materialThumbnailUrl: block.material?.Thumbnail?.url,
      content: block.content ?? {},
      images: (block.images ?? []).map(img => ({ id: img.id ?? 0, url: img.url })),
    })),
  );

  const [theme, setTheme] = useState<ThemeConfig>(site.theme ?? {});
  const [seo, setSeo] = useState<SeoConfig>({
    metaTitle: site.seo?.metaTitle ?? '',
    metaDescription: site.seo?.metaDescription ?? '',
  });
  const [tracking, setTracking] = useState<TrackingConfig>(site.tracking ?? {});
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    blocks.length > 0 ? 0 : null,
  );
  const [rightTab, setRightTab] = useState<'block' | 'theme' | 'seo' | 'tracking'>('block');
  const [showPicker, setShowPicker] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  // Auto-collapse panels based on viewport width
  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      setLeftOpen(w >= 900);
      setRightOpen(w >= 1200);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = blocks.findIndex(b => b._key === active.id);
    const newIndex = blocks.findIndex(b => b._key === over.id);
    const next = arrayMove(blocks, oldIndex, newIndex);
    setBlocks(next);
    setSelectedIndex(newIndex);
  };

  const handleDelete = (index: number) => {
    const next = blocks.filter((_, i) => i !== index);
    setBlocks(next);
    if (selectedIndex === index) {
      setSelectedIndex(next.length > 0 ? Math.min(index, next.length - 1) : null);
    } else if (selectedIndex !== null && selectedIndex > index) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const handleSelectBlock = (index: number) => {
    setSelectedIndex(index);
    setRightTab('block');
  };

  const handleAddMaterial = (material: MaterialData) => {
    const newBlock: EditorBlock = {
      _key: `block-new-${Date.now()}`,
      materialDocumentId: material.documentId,
      materialName: material.Name,
      materialCategory: material.Category,
      materialThumbnailUrl: material.Thumbnail?.url,
      content: getDefaultContent(material.Category),
      images: [],
    };
    const next = [...blocks, newBlock];
    setBlocks(next);
    setSelectedIndex(next.length - 1);
    setRightTab('block');
    setShowPicker(false);
  };

  const handleContentChange = (index: number, content: Record<string, unknown>) => {
    const next = [...blocks];
    next[index] = { ...next[index], content };
    setBlocks(next);
  };

  const handleImagesChange = (index: number, images: { id: number; url: string }[]) => {
    const next = [...blocks];
    next[index] = { ...next[index], images };
    setBlocks(next);
  };

  const handleSave = () => {
    startTransition(async () => {
      try {
        await updateSiteAction(site.documentId, {
          sections: blocks.map(b => ({
            material: b.materialDocumentId,
            content: b.content,
            images: b.images.filter(img => img.id > 0).map(img => img.id),
          })),
          theme,
          seo,
          tracking,
        });
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2500);
      } catch {
        setSaveStatus('error');
        setTimeout(() => setSaveStatus('idle'), 3000);
      }
    });
  };

  const selectedBlock = selectedIndex !== null ? blocks[selectedIndex] : null;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div
        className="bg-white px-6 py-3 shrink-0 flex items-center justify-between"
        style={{ borderBottom: '1px solid #DCDCE4' }}
      >
        <div>
          <div className="flex items-center gap-2 text-xs mb-0.5" style={{ color: '#8E8EA9' }}>
            <span>商家後台</span><span>/</span><span>網站編輯</span>
          </div>
          <h1 className="text-base font-semibold" style={{ color: '#32324D' }}>{site.title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/merchant/editor/preview"
            className="px-3 py-1.5 text-sm font-medium rounded-sm"
            style={{ color: '#32324D', border: '1px solid #DCDCE4', background: 'white' }}
          >
            預覽
          </Link>
          <SaveButton isPending={isPending} status={saveStatus} onClick={handleSave} />
        </div>
      </div>

      {/* 3-column body */}
      <DndContext id="site-editor-dnd" sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="flex flex-1 overflow-hidden">

          {/* LEFT: Section list */}
          <div
            className="shrink-0 flex flex-col overflow-hidden"
            style={{
              width: leftOpen ? '208px' : '0px',
              transition: 'width 0.2s ease',
              borderRight: '1px solid #DCDCE4',
              background: '#FAFAFA',
            }}
          >
            {/* List header */}
            <div
              className="px-3 py-2.5 flex items-center justify-between shrink-0"
              style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#666687' }}>
                頁面區塊
              </p>
              <span
                className="text-xs font-medium px-1.5 py-0.5 rounded-full"
                style={{ background: '#EAE9FF', color: '#4945FF' }}
              >
                {blocks.length}
              </span>
            </div>

            {/* Sortable list */}
            <div className="flex-1 overflow-y-auto p-2">
              <SortableContext items={blocks.map(b => b._key)} strategy={verticalListSortingStrategy}>
                <SectionList
                  blocks={blocks}
                  selectedIndex={selectedIndex}
                  onSelect={handleSelectBlock}
                  onDelete={handleDelete}
                />
              </SortableContext>
            </div>

            {/* Add block button */}
            <div className="p-2 shrink-0" style={{ borderTop: '1px solid #DCDCE4' }}>
              <button
                onClick={() => setShowPicker(true)}
                className="w-full py-2 text-xs font-medium rounded-sm flex items-center justify-center gap-1.5"
                style={{ color: '#4945FF', border: '1px dashed #C0BFFF', background: '#F0F0FF' }}
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M12 5v14M5 12h14"/>
                </svg>
                新增區塊
              </button>
            </div>
          </div>

          {/* CENTER: Live preview */}
          <div className="flex-1 overflow-hidden relative">
            <LivePreview
              blocks={blocks}
              merchant={merchant}
              theme={theme}
              selectedIndex={selectedIndex}
              onSelect={handleSelectBlock}
            />

            {/* Left panel toggle tab */}
            <button
              onClick={() => setLeftOpen(v => !v)}
              title={leftOpen ? '收起區塊列' : '展開區塊列'}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
              style={{
                background: '#F6F6F9',
                border: '1px solid #DCDCE4',
                borderLeft: 'none',
                borderRadius: '0 6px 6px 0',
                width: '18px',
                height: '52px',
                color: '#666687',
              }}
            >
              {leftOpen ? (
                <svg viewBox="0 0 10 14" className="w-2.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <polyline points="9,1 5,7 9,13"/>
                  <polyline points="5,1 1,7 5,13"/>
                </svg>
              ) : (
                <svg viewBox="0 0 10 14" className="w-2.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <polyline points="1,1 5,7 1,13"/>
                  <polyline points="5,1 9,7 5,13"/>
                </svg>
              )}
            </button>

            {/* Right panel toggle tab */}
            <button
              onClick={() => setRightOpen(v => !v)}
              title={rightOpen ? '收起編輯欄' : '展開編輯欄'}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
              style={{
                background: 'white',
                border: '1px solid #DCDCE4',
                borderRight: 'none',
                borderRadius: '6px 0 0 6px',
                width: '18px',
                height: '52px',
                color: '#666687',
              }}
            >
              {rightOpen ? (
                <svg viewBox="0 0 10 14" className="w-2.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <polyline points="1,1 5,7 1,13"/>
                  <polyline points="5,1 9,7 5,13"/>
                </svg>
              ) : (
                <svg viewBox="0 0 10 14" className="w-2.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <polyline points="9,1 5,7 9,13"/>
                  <polyline points="5,1 1,7 5,13"/>
                </svg>
              )}
            </button>
          </div>

          {/* RIGHT: Tabbed panel */}
          <div
            className="shrink-0 flex flex-col overflow-hidden"
            style={{
              width: rightOpen ? '320px' : '0px',
              transition: 'width 0.2s ease',
              borderLeft: '1px solid #DCDCE4',
              background: 'white',
            }}
          >
            {/* Tab bar */}
            <div className="shrink-0 flex" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
              {([
                { key: 'block',    label: '區塊' },
                { key: 'theme',    label: '主題' },
                { key: 'seo',      label: 'SEO' },
                { key: 'tracking', label: '追蹤' },
              ] as { key: typeof rightTab; label: string }[]).map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setRightTab(tab.key)}
                  className="flex-1 py-2.5 text-xs font-semibold transition-colors"
                  style={{
                    color: rightTab === tab.key ? '#4945FF' : '#8E8EA9',
                    borderBottom: rightTab === tab.key ? '2px solid #4945FF' : '2px solid transparent',
                    background: 'transparent',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 overflow-y-auto">
              {rightTab === 'block' && (
                selectedBlock ? (
                  <>
                    <div
                      className="px-4 py-3 flex items-center gap-2.5 shrink-0"
                      style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}
                    >
                      <CategoryBadge category={selectedBlock.materialCategory} />
                      <p className="text-sm font-semibold truncate" style={{ color: '#32324D' }}>
                        {selectedBlock.materialName || selectedBlock.materialCategory}
                      </p>
                    </div>
                    <div className="px-4 py-4">
                      <ContentForm
                        category={selectedBlock.materialCategory}
                        content={selectedBlock.content}
                        onChange={content => handleContentChange(selectedIndex!, content)}
                        images={selectedBlock.images}
                        onImagesChange={images => handleImagesChange(selectedIndex!, images)}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 px-4 text-center">
                    <p className="text-xs" style={{ color: '#8E8EA9' }}>點擊左側預覽區塊<br/>或新增區塊開始編輯</p>
                  </div>
                )
              )}
              {rightTab === 'theme' && <ThemePanel theme={theme} onChange={setTheme} />}
              {rightTab === 'seo' && <SeoPanel seo={seo} onChange={setSeo} />}
              {rightTab === 'tracking' && <TrackingPanel tracking={tracking} onChange={setTracking} />}
            </div>
          </div>
        </div>
      </DndContext>

      {showPicker && (
        <MaterialPickerModal
          materials={materials}
          onSelect={handleAddMaterial}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  const c = getTemplateColor(category);
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-sm shrink-0"
      style={{ background: c.bg, color: c.text }}
    >
      {getTemplateLabel(category)}
    </span>
  );
}

function SaveButton({
  isPending, status, onClick,
}: {
  isPending: boolean;
  status: 'idle' | 'saved' | 'error';
  onClick: () => void;
}) {
  const label = isPending ? '儲存中...' : status === 'saved' ? '✓ 已儲存' : status === 'error' ? '儲存失敗' : '儲存';
  const bg = status === 'saved' ? '#328048' : status === 'error' ? '#D02B20' : '#4945FF';
  return (
    <button
      onClick={onClick}
      disabled={isPending}
      className="px-4 py-1.5 text-sm font-medium text-white rounded-sm disabled:opacity-60"
      style={{ background: bg }}
    >
      {label}
    </button>
  );
}
