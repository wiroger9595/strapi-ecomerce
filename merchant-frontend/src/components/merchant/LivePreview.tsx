'use client';

import type { EditorBlock } from './SiteEditor';
import type { MerchantData, ThemeConfig, BlockData } from '@/lib/strapi';
import { generateThemeCSS } from '@/lib/theme';
import { SectionRenderer } from '@/components/sections/SectionRenderer';
import { categoryLabels } from './SiteEditor';

function toBlockData(block: EditorBlock): BlockData {
  return {
    id: 0,
    material: {
      id: 0,
      documentId: block.materialDocumentId,
      Category: block.materialCategory,
      Name: block.materialName,
      Thumbnail: block.materialThumbnailUrl ? { url: block.materialThumbnailUrl } : undefined,
    },
    content: block.content,
    images: block.images as BlockData['images'],
  };
}

interface Props {
  blocks: EditorBlock[];
  merchant: MerchantData;
  theme: ThemeConfig;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

export function LivePreview({ blocks, merchant, theme, selectedIndex, onSelect }: Props) {
  const themeCSS = generateThemeCSS(theme);

  return (
    <div className="absolute inset-0 overflow-y-auto" style={{ background: '#E8E8EE' }}>
      <style dangerouslySetInnerHTML={{ __html: themeCSS }} />

      {blocks.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full gap-3">
          <div className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: '#DCDCE4' }}>
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="#8E8EA9" strokeWidth={1.5}>
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M9 3v18M3 9h18" strokeOpacity="0.5"/>
            </svg>
          </div>
          <p className="text-sm" style={{ color: '#8E8EA9' }}>從右側「新增區塊」開始設計</p>
        </div>
      ) : (
        <div className="min-h-full">
          {blocks.map((block, index) => {
            const isSelected = index === selectedIndex;
            return (
              <div
                key={block._key}
                onClick={() => onSelect(index)}
                className="relative cursor-pointer group"
                style={{
                  outline: isSelected ? '3px solid #4945FF' : '3px solid transparent',
                  outlineOffset: '-3px',
                  transition: 'outline-color 0.15s',
                }}
              >
                {/* Label badge */}
                <div
                  className="absolute top-2 left-2 z-20 px-2 py-0.5 text-xs font-semibold rounded pointer-events-none transition-opacity"
                  style={{
                    background: isSelected ? '#4945FF' : 'rgba(50,50,77,0.7)',
                    color: 'white',
                    opacity: isSelected ? 1 : 0,
                  }}
                >
                  {categoryLabels[block.materialCategory] ?? block.materialCategory}
                </div>

                {/* Hover overlay */}
                {!isSelected && (
                  <div className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ outline: '2px dashed #4945FF', outlineOffset: '-2px' }} />
                )}

                <SectionRenderer block={toBlockData(block)} merchant={merchant} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
