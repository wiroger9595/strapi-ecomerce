'use client';

import { useState } from 'react';
import type { MaterialData } from '@/lib/strapi';
import {
  getTemplateLabel,
  getTemplateColor,
  getTemplateSection,
  getTemplateGroup,
  isTemplateUnique,
  type TemplateGroup,
} from '@/lib/templateRegistry';
import { templatePreviews } from '@/lib/templatePreviews';

interface Props {
  materials: MaterialData[];
  existingCategories: string[];
  onSelect: (material: MaterialData) => void;
  onClose: () => void;
}

type SectionTab = 'header' | 'body' | 'footer';

const SECTION_TABS: { key: SectionTab; label: string; sub: string }[] = [
  { key: 'header', label: '頁首', sub: '導覽列' },
  { key: 'body',   label: '頁中', sub: '主要內容區塊' },
  { key: 'footer', label: '頁尾', sub: '頁底資訊' },
];

const BODY_GROUPS: TemplateGroup[] = [
  '視覺吸引',
  '服務產品',
  '圖像展示',
  '數據信任',
  '行動轉換',
];

export function MaterialPickerModal({ materials, existingCategories, onSelect, onClose }: Props) {
  const [tab, setTab] = useState<SectionTab>('body');

  // Group materials by category
  const byCategory = materials.reduce<Record<string, MaterialData>>((acc, m) => {
    if (m.Category && !acc[m.Category]) acc[m.Category] = m;
    return acc;
  }, {});

  const filtered = Object.values(byCategory).filter(
    m => getTemplateSection(m.Category) === tab,
  );

  // For body: group by subgroup
  const bodyGrouped: Partial<Record<TemplateGroup, MaterialData[]>> = {};
  if (tab === 'body') {
    for (const m of filtered) {
      const g = getTemplateGroup(m.Category) ?? '服務產品';
      if (!bodyGrouped[g]) bodyGrouped[g] = [];
      bodyGrouped[g]!.push(m);
    }
  }

  const isEmpty = filtered.length === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className="relative bg-white w-full max-w-3xl max-h-[85vh] flex flex-col rounded-sm shadow-2xl"
        style={{ border: '1px solid #DCDCE4' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 shrink-0"
          style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}
        >
          <div>
            <h2 className="font-semibold" style={{ color: '#32324D' }}>新增區塊</h2>
            <p className="text-xs mt-0.5" style={{ color: '#8E8EA9' }}>選擇一個區塊模板加入您的網站</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-sm transition-colors"
            style={{ color: '#8E8EA9', border: '1px solid #DCDCE4', background: 'white' }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Section tabs */}
        <div className="flex shrink-0" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
          {SECTION_TABS.map(s => (
            <button
              key={s.key}
              onClick={() => setTab(s.key)}
              className="flex-1 py-3 flex flex-col items-center gap-0.5 transition-colors"
              style={{
                borderBottom: tab === s.key ? '2px solid #4945FF' : '2px solid transparent',
                background: 'transparent',
              }}
            >
              <span className="text-sm font-semibold" style={{ color: tab === s.key ? '#4945FF' : '#32324D' }}>
                {s.label}
              </span>
              <span className="text-xs" style={{ color: '#8E8EA9' }}>{s.sub}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {isEmpty ? (
            <div className="text-center py-16">
              <p className="font-medium" style={{ color: '#32324D' }}>此分區尚無可用模板</p>
              <p className="text-sm mt-1" style={{ color: '#8E8EA9' }}>請至 Strapi Admin 建立 Material 並發布</p>
            </div>
          ) : tab === 'body' ? (
            BODY_GROUPS.map(group => {
              const items = bodyGrouped[group];
              if (!items?.length) return null;
              return (
                <div key={group} className="mb-8">
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-3"
                    style={{ color: '#666687' }}
                  >
                    {group}
                  </p>
                  <TemplateGrid items={items} existingCategories={existingCategories} onSelect={onSelect} />
                </div>
              );
            })
          ) : (
            <TemplateGrid items={filtered} existingCategories={existingCategories} onSelect={onSelect} />
          )}
        </div>
      </div>
    </div>
  );
}

function TemplateGrid({
  items,
  existingCategories,
  onSelect,
}: {
  items: MaterialData[];
  existingCategories: string[];
  onSelect: (m: MaterialData) => void;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {items.map(material => {
        const category = material.Category ?? '';
        const isUsed = isTemplateUnique(category) && existingCategories.includes(category);
        const c = getTemplateColor(category);
        const PreviewComp = templatePreviews[category];

        return (
          <button
            key={material.documentId}
            onClick={() => !isUsed && onSelect(material)}
            disabled={isUsed}
            className="text-left rounded-sm overflow-hidden transition-all group"
            style={{
              border: '2px solid #DCDCE4',
              opacity: isUsed ? 0.5 : 1,
              cursor: isUsed ? 'not-allowed' : 'pointer',
            }}
            onMouseEnter={e => {
              if (!isUsed) {
                (e.currentTarget as HTMLElement).style.border = '2px solid #4945FF';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(73,69,255,0.15)';
              }
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.border = '2px solid #DCDCE4';
              (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
          >
            {/* Preview area */}
            <div className="aspect-video relative overflow-hidden" style={{ background: '#F6F6F9' }}>
              {PreviewComp ? (
                <PreviewComp />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-xs" style={{ color: '#8E8EA9' }}>{getTemplateLabel(category)}</span>
                </div>
              )}
              {isUsed && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded-sm"
                    style={{ background: '#F6F6F9', color: '#666687', border: '1px solid #DCDCE4' }}
                  >
                    已加入
                  </span>
                </div>
              )}
            </div>

            {/* Label bar */}
            <div
              className="px-3 py-2 flex items-center gap-2"
              style={{ borderTop: '1px solid #DCDCE4', background: 'white' }}
            >
              <span
                className="text-xs font-semibold px-1.5 py-0.5 rounded-sm shrink-0"
                style={{ background: c.bg, color: c.text }}
              >
                {getTemplateLabel(category)}
              </span>
              <span className="text-xs truncate" style={{ color: '#8E8EA9' }}>
                {material.Name || category}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
