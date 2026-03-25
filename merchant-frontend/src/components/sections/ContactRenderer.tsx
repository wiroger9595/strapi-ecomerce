'use client';

import type { BlockData } from '@/lib/strapi';

interface Props {
  block: BlockData;
}

export function ContactRenderer({ block }: Props) {
  const c = block.content as {
    title?: string;
    description?: string;
    email?: string;
    phone?: string;
    address?: string;
  } | undefined;

  return (
    <section id="contact" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {c?.title && <h2 className="section-title">{c.title}</h2>}
        {c?.description && <p className="section-description">{c.description}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            {c?.email && (
              <div className="flex items-start gap-4">
                <span className="text-2xl">✉️</span>
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <a href={`mailto:${c.email}`} className="text-gray-600 hover:underline">{c.email}</a>
                </div>
              </div>
            )}
            {c?.phone && (
              <div className="flex items-start gap-4">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-semibold mb-1">電話</p>
                  <a href={`tel:${c.phone}`} className="text-gray-600 hover:underline">{c.phone}</a>
                </div>
              </div>
            )}
            {c?.address && (
              <div className="flex items-start gap-4">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-semibold mb-1">地址</p>
                  <p className="text-gray-600">{c.address}</p>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <input
              type="text"
              placeholder="您的姓名"
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[var(--color-primary)]"
              style={{ borderRadius: 'var(--border-radius)' }}
            />
            <input
              type="email"
              placeholder="Email 地址"
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[var(--color-primary)]"
              style={{ borderRadius: 'var(--border-radius)' }}
            />
            <textarea
              rows={4}
              placeholder="您的訊息..."
              className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[var(--color-primary)] resize-none"
              style={{ borderRadius: 'var(--border-radius)' }}
            />
            <button type="submit" className="btn-primary w-full text-center">送出訊息</button>
          </form>
        </div>
      </div>
    </section>
  );
}
