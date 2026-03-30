'use client';

import Image from 'next/image';
import type { MaterialData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';
import { getTemplateLabel, getTemplateColor } from '@/lib/templateRegistry';

interface Props {
  materials: MaterialData[];
  onSelect: (material: MaterialData) => void;
  onClose: () => void;
}

export function MaterialPickerModal({ materials, onSelect, onClose }: Props) {
  const grouped = materials.reduce<Record<string, MaterialData[]>>((acc, m) => {
    const cat = m.Category ?? 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(m);
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className="relative bg-white w-full max-w-2xl max-h-[80vh] flex flex-col rounded-sm shadow-2xl"
        style={{ border: '1px solid #DCDCE4' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 shrink-0"
          style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}
        >
          <div>
            <h2 className="font-semibold" style={{ color: '#32324D' }}>選擇設計模板</h2>
            <p className="text-xs mt-0.5" style={{ color: '#8E8EA9' }}>
              選擇一個區塊模板加入您的網站
            </p>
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {Object.keys(grouped).length === 0 ? (
            <div className="text-center py-16">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: '#F6F6F9' }}
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="#8E8EA9" strokeWidth={1.5}>
                  <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/>
                  <path d="M16 3l-4 4-4-4"/>
                </svg>
              </div>
              <p className="font-medium" style={{ color: '#32324D' }}>尚無可用的設計模板</p>
              <p className="text-sm mt-1" style={{ color: '#8E8EA9' }}>
                請至 Strapi Admin 建立 Material 並發布
              </p>
            </div>
          ) : (
            Object.entries(grouped).map(([category, items]) => {
              const c = getTemplateColor(category);
              return (
                <div key={category} className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-sm"
                      style={{ background: c.bg, color: c.text }}
                    >
                      {getTemplateLabel(category)}
                    </span>
                    <span className="text-xs" style={{ color: '#8E8EA9' }}>
                      {items.length} 個模板
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {items.map(material => {
                      const thumbUrl = material.Thumbnail
                        ? getStrapiMedia(material.Thumbnail.url)
                        : null;
                      return (
                        <button
                          key={material.documentId}
                          onClick={() => onSelect(material)}
                          className="group text-left rounded-sm overflow-hidden transition-all"
                          style={{
                            border: '2px solid #DCDCE4',
                          }}
                          onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.border = '2px solid #4945FF';
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(73,69,255,0.15)';
                          }}
                          onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.border = '2px solid #DCDCE4';
                            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                          }}
                        >
                          {/* Thumbnail */}
                          <div className="aspect-video relative" style={{ background: '#F6F6F9' }}>
                            {thumbUrl ? (
                              <Image src={thumbUrl} alt={material.Name ?? ''} fill className="object-cover" />
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center gap-1">
                                <div
                                  className="w-8 h-8 rounded-sm flex items-center justify-center"
                                  style={{ background: c.bg }}
                                >
                                  <span style={{ color: c.text, fontSize: '14px' }}>
                                    {category[0]}
                                  </span>
                                </div>
                                <span className="text-xs" style={{ color: '#8E8EA9' }}>
                                  {getTemplateLabel(category)}
                                </span>
                              </div>
                            )}
                          </div>
                          {/* Info */}
                          <div className="px-3 py-2.5" style={{ borderTop: '1px solid #DCDCE4' }}>
                            <p
                              className="text-sm font-medium truncate"
                              style={{ color: '#32324D' }}
                            >
                              {material.Name || category}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
