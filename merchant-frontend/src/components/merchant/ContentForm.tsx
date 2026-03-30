'use client';

import type { MaterialCategory } from '@/lib/strapi';
import { templateFormMap } from '@/components/forms';
import type { UploadedImage } from '@/components/forms';

export type { UploadedImage };

interface Props {
  category: MaterialCategory;
  content: Record<string, unknown>;
  onChange: (content: Record<string, unknown>) => void;
  images: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
}

export function ContentForm({ category, content, onChange, images, onImagesChange }: Props) {
  const Form = templateFormMap[category];
  if (!Form) {
    return <p className="text-sm" style={{ color: '#8E8EA9' }}>此區塊類型無可編輯欄位</p>;
  }
  return <Form content={content} onChange={onChange} images={images} onImagesChange={onImagesChange} />;
}
