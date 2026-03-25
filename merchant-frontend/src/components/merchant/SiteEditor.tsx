'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { updateSiteAction } from '@/actions/site';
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

export interface EditorBlock {
  _key: string;
  materialDocumentId: string;
  materialName: string;
  materialCategory: MaterialCategory;
  materialThumbnailUrl?: string;
  content: Record<string, unknown>;
  images: { url: string }[];
}

interface Props {
  site: MerchantSiteData;
  merchant: MerchantData;
  materials: MaterialData[];
}

export function SiteEditor({ site, materials }: Props) {
  const [blocks, setBlocks] = useState<EditorBlock[]>(() =>
    (site.sections ?? []).map((block, i) => ({
      _key: `block-${i}-${block.id}`,
      materialDocumentId: block.material?.documentId ?? '',
      materialName: block.material?.Name ?? '',
      materialCategory: (block.material?.Category ?? 'Hero') as MaterialCategory,
      materialThumbnailUrl: block.material?.Thumbnail?.url,
      content: block.content ?? {},
      images: block.images ?? [],
    })),
  );

  const [theme, setTheme] = useState<ThemeConfig>(site.theme ?? {});
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    blocks.length > 0 ? 0 : null,
  );
  const [showPicker, setShowPicker] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const next = [...blocks];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    setBlocks(next);
    setSelectedIndex(index - 1);
  };

  const handleMoveDown = (index: number) => {
    if (index === blocks.length - 1) return;
    const next = [...blocks];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    setBlocks(next);
    setSelectedIndex(index + 1);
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

  const handleAddMaterial = (material: MaterialData) => {
    const newBlock: EditorBlock = {
      _key: `block-new-${Date.now()}`,
      materialDocumentId: material.documentId,
      materialName: material.Name,
      materialCategory: material.Category,
      materialThumbnailUrl: material.Thumbnail?.url,
      content: {},
      images: [],
    };
    const next = [...blocks, newBlock];
    setBlocks(next);
    setSelectedIndex(next.length - 1);
    setShowPicker(false);
  };

  const handleContentChange = (index: number, content: Record<string, unknown>) => {
    const next = [...blocks];
    next[index] = { ...next[index], content };
    setBlocks(next);
  };

  const handleSave = () => {
    startTransition(async () => {
      try {
        await updateSiteAction(site.documentId, {
          sections: blocks.map((b) => ({
            material: b.materialDocumentId,
            content: b.content,
          })),
          theme,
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
      {/* Strapi-style header */}
      <div className="bg-white px-10 py-4 shrink-0 flex items-center justify-between" style={{ borderBottom: '1px solid #DCDCE4' }}>
        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs mb-0.5" style={{ color: '#8E8EA9' }}>
            <span>商家後台</span>
            <span>/</span>
            <span>網站編輯</span>
          </div>
          <h1 className="text-lg font-semibold" style={{ color: '#32324D' }}>{site.title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/merchant/editor/preview"
            className="px-4 py-2 text-sm font-medium rounded-sm transition-colors"
            style={{ color: '#32324D', border: '1px solid #DCDCE4', background: 'white' }}
          >
            預覽
          </Link>
          <SaveButton isPending={isPending} status={saveStatus} onClick={handleSave} />
        </div>
      </div>

      {/* Body: left=form, right=sidebar */}
      <div className="flex flex-1 overflow-hidden" style={{ background: '#F6F6F9' }}>

        {/* Left: content form */}
        <div className="flex-1 overflow-y-auto px-10 py-8">
          {selectedBlock ? (
            <div className="max-w-2xl">
              {/* Block header */}
              <div className="bg-white rounded-sm mb-0" style={{ border: '1px solid #DCDCE4', borderBottom: 'none' }}>
                <div className="px-6 py-4" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
                  <div className="flex items-center gap-3">
                    <CategoryBadge category={selectedBlock.materialCategory} />
                    <div>
                      <p className="font-semibold text-sm" style={{ color: '#32324D' }}>
                        {selectedBlock.materialName || selectedBlock.materialCategory}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: '#8E8EA9' }}>
                        {categoryLabels[selectedBlock.materialCategory] ?? selectedBlock.materialCategory}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-6">
                  <ContentForm
                    category={selectedBlock.materialCategory}
                    content={selectedBlock.content}
                    onChange={(content) => handleContentChange(selectedIndex!, content)}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: '#EAE9FF' }}
                >
                  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="#4945FF" strokeWidth={1.5}>
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeOpacity="0.5"/>
                  </svg>
                </div>
                <p className="font-medium" style={{ color: '#32324D' }}>選擇右側區塊來編輯內容</p>
                <p className="text-sm mt-1" style={{ color: '#8E8EA9' }}>或點擊「新增區塊」加入設計模板</p>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="w-72 shrink-0 overflow-y-auto flex flex-col" style={{ borderLeft: '1px solid #DCDCE4' }}>
          {/* Section list panel */}
          <div className="bg-white" style={{ borderBottom: '1px solid #DCDCE4' }}>
            <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#666687' }}>
                頁面區塊
              </p>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{ background: '#EAE9FF', color: '#4945FF' }}
              >
                {blocks.length}
              </span>
            </div>
            <div className="p-3 space-y-1 min-h-15">
              <SectionList
                blocks={blocks}
                selectedIndex={selectedIndex}
                onSelect={setSelectedIndex}
                onMoveUp={handleMoveUp}
                onMoveDown={handleMoveDown}
                onDelete={handleDelete}
              />
            </div>
            <div className="px-3 pb-3">
              <button
                onClick={() => setShowPicker(true)}
                className="w-full py-2 text-sm font-medium rounded-sm transition-colors flex items-center justify-center gap-2"
                style={{ color: '#4945FF', border: '1px dashed #C0BFFF', background: '#F0F0FF' }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 5v14M5 12h14"/>
                </svg>
                新增區塊
              </button>
            </div>
          </div>

          {/* Theme panel */}
          <div className="bg-white flex-1">
            <ThemePanel theme={theme} onChange={setTheme} />
          </div>
        </div>
      </div>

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

const categoryLabels: Record<string, string> = {
  Hero: '封面橫幅',
  Features: '特色介紹',
  ProductGrid: '產品展示',
  Gallery: '圖片藝廊',
  Testimonials: '客戶評價',
  CTA: '行動呼籲',
  Contact: '聯絡資訊',
  Footer: '頁尾',
};

const categoryColors: Record<string, { bg: string; text: string }> = {
  Hero:         { bg: '#EAE9FF', text: '#4945FF' },
  Features:     { bg: '#FFF3CD', text: '#73530C' },
  ProductGrid:  { bg: '#EAFBE7', text: '#328048' },
  Gallery:      { bg: '#F0F8FF', text: '#1A6DB5' },
  Testimonials: { bg: '#FFF0F3', text: '#D02B20' },
  CTA:          { bg: '#FFE8CC', text: '#B35C00' },
  Contact:      { bg: '#E8F5E9', text: '#1B5E20' },
  Footer:       { bg: '#F3F4F6', text: '#374151' },
};

export function CategoryBadge({ category }: { category: string }) {
  const c = categoryColors[category] ?? { bg: '#F3F4F6', text: '#374151' };
  return (
    <span
      className="text-xs font-semibold px-2.5 py-1 rounded-sm"
      style={{ background: c.bg, color: c.text }}
    >
      {categoryLabels[category] ?? category}
    </span>
  );
}

function SaveButton({
  isPending,
  status,
  onClick,
}: {
  isPending: boolean;
  status: 'idle' | 'saved' | 'error';
  onClick: () => void;
}) {
  const label =
    isPending ? '儲存中...'
    : status === 'saved' ? '✓ 已儲存'
    : status === 'error' ? '儲存失敗'
    : '儲存';

  const bg =
    status === 'saved' ? '#328048'
    : status === 'error' ? '#D02B20'
    : '#4945FF';

  return (
    <button
      onClick={onClick}
      disabled={isPending}
      className="px-4 py-2 text-sm font-medium text-white rounded-sm transition-colors disabled:opacity-60"
      style={{ background: bg }}
    >
      {label}
    </button>
  );
}
