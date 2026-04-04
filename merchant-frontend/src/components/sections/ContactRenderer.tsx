'use client';
import type { BlockData } from '@/lib/strapi';

interface Props { block: BlockData; }

export function ContactRenderer({ block }: Props) {
  const c = block.content as {
    title?: string; description?: string;
    email?: string; phone?: string; address?: string;
    lineId?: string;
  } | undefined;

  return (
    <section id="contact" className="py-12 px-5 sm:px-8 md:py-20 lg:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* Left */}
          <div>
            {c?.title && (
              <h2 className="text-2xl sm:text-3xl font-bold mb-3 pl-4"
                style={{ borderLeft: '4px solid var(--color-primary, #E8820C)', color: 'var(--color-heading, #1C1C37)' }}>
                {c.title}
              </h2>
            )}
            {c?.description && (
              <p className="text-sm mb-10 pl-5" style={{ color: '#666' }}>{c.description}</p>
            )}
            <div className="space-y-5">
              {c?.email && (
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: '#FFF0E6' }}>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="var(--color-primary, #E8820C)" strokeWidth={2}>
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#8E8EA9' }}>Email</p>
                    <a href={`mailto:${c.email}`} className="text-sm font-medium hover:underline" style={{ color: 'var(--color-heading, #1C1C37)' }}>{c.email}</a>
                  </div>
                </div>
              )}
              {c?.phone && (
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: '#FFF0E6' }}>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="var(--color-primary, #E8820C)" strokeWidth={2}>
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.5a16 16 0 006.59 6.59l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#8E8EA9' }}>電話</p>
                    <a href={`tel:${c.phone}`} className="text-sm font-medium hover:underline" style={{ color: 'var(--color-heading, #1C1C37)' }}>{c.phone}</a>
                  </div>
                </div>
              )}
              {c?.address && (
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: '#FFF0E6' }}>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="var(--color-primary, #E8820C)" strokeWidth={2}>
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#8E8EA9' }}>地址</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--color-heading, #1C1C37)' }}>{c.address}</p>
                  </div>
                </div>
              )}
              {c?.lineId && (
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: '#FFF0E6' }}>
                    <span className="text-base font-bold" style={{ color: 'var(--color-primary, #E8820C)' }}>L</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#8E8EA9' }}>Line ID</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--color-heading, #1C1C37)' }}>{c.lineId}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: contact form */}
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <input type="text" placeholder="您的姓名"
              className="w-full px-4 py-3 text-sm rounded-lg outline-none focus:ring-2 transition-all"
              style={{ border: '1px solid #DCDCE4', background: '#F9F9FB' }}
            />
            <input type="email" placeholder="Email 地址"
              className="w-full px-4 py-3 text-sm rounded-lg outline-none focus:ring-2 transition-all"
              style={{ border: '1px solid #DCDCE4', background: '#F9F9FB' }}
            />
            <input type="tel" placeholder="聯絡電話"
              className="w-full px-4 py-3 text-sm rounded-lg outline-none focus:ring-2 transition-all"
              style={{ border: '1px solid #DCDCE4', background: '#F9F9FB' }}
            />
            <textarea rows={4} placeholder="您的訊息..."
              className="w-full px-4 py-3 text-sm rounded-lg outline-none focus:ring-2 transition-all resize-none"
              style={{ border: '1px solid #DCDCE4', background: '#F9F9FB' }}
            />
            <button type="submit"
              className="w-full py-3 text-sm font-semibold text-white rounded-lg transition-opacity hover:opacity-90"
              style={{ background: 'var(--color-primary, #E8820C)' }}>
              送出訊息
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
