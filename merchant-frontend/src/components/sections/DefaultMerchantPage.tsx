import Image from 'next/image';
import type { MerchantData, StrapiMedia } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface Props {
  merchant?: MerchantData;
  siteName: string;
  images?: StrapiMedia[];
}

export function DefaultMerchantPage({ merchant, siteName, images = [] }: Props) {
  const logoUrl = merchant?.logo ? getStrapiMedia(merchant.logo.url) : null;
  const name = merchant?.name || siteName;
  const email = merchant?.contactEmail;
  const phone = merchant?.contactPhone;
  const description = merchant?.description;

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>

      {/* ── Hero ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-white px-6 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1C1C37 0%, #2D2B5E 50%, #4945FF 100%)',
        }}
      >
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #7B79FF 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

        <div className="relative z-10 text-center max-w-3xl">
          {logoUrl && (
            <div className="mb-8 flex justify-center">
              <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center overflow-hidden"
                style={{ border: '2px solid rgba(255,255,255,0.2)' }}>
                <Image src={logoUrl} alt={name} width={80} height={80} className="object-contain" />
              </div>
            </div>
          )}

          {!logoUrl && (
            <div className="mb-8 flex justify-center">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold"
                style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.25)' }}>
                {name[0]?.toUpperCase()}
              </div>
            </div>
          )}

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            {name}
          </h1>

          {description ? (
            <p className="text-lg md:text-xl leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.75)' }}>
              {description}
            </p>
          ) : (
            <p className="text-lg md:text-xl leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.75)' }}>
              專業、用心、值得信賴
            </p>
          )}

          <a
            href="#contact"
            className="inline-block px-10 py-4 text-base font-semibold rounded-xl transition-all"
            style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.35)', backdropFilter: 'blur(8px)' }}
          >
            聯絡我們
          </a>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, transparent, white)' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>
      </section>

      {/* ── Gallery (if images) ── */}
      {images.length > 0 && (
        <section className="py-24 px-6" style={{ background: '#F6F6F9' }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4" style={{ color: '#1C1C37' }}>
              作品展示
            </h2>
            <p className="text-center mb-12" style={{ color: '#666687' }}>精選作品一覽</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((img, i) => {
                const url = getStrapiMedia(img.url);
                if (!url) return null;
                return (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                    <Image
                      src={url}
                      alt={img.alternativeText || `作品 ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(73,69,255,0.15)' }} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Features ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4" style={{ color: '#1C1C37' }}>
            為什麼選擇我們
          </h2>
          <p className="text-center mb-16" style={{ color: '#666687' }}>
            我們提供最專業的服務與最用心的態度
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🎯', title: '專業服務', desc: '多年豐富經驗，提供最專業的解決方案' },
              { icon: '💎', title: '品質保證', desc: '嚴格的品質把關，讓每個細節都完美' },
              { icon: '🤝', title: '用心服務', desc: '以客戶需求為優先，提供貼心的售後服務' },
            ].map(f => (
              <div key={f.title} className="text-center p-8 rounded-2xl transition-all hover:shadow-lg"
                style={{ border: '1px solid #DCDCE4' }}>
                <div className="text-4xl mb-5">{f.icon}</div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#1C1C37' }}>{f.title}</h3>
                <p className="leading-relaxed text-sm" style={{ color: '#666687' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #4945FF 0%, #2D2B5E 100%)' }}>
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">準備好開始了嗎？</h2>
          <p className="text-lg mb-10 opacity-80">立即聯絡我們，讓我們為您提供最好的服務</p>
          <a href="#contact"
            className="inline-block px-10 py-4 font-semibold rounded-xl text-base transition-all hover:opacity-90"
            style={{ background: 'white', color: '#4945FF' }}>
            立即聯絡
          </a>
        </div>
      </section>

      {/* ── Contact ── */}
      {(email || phone) && (
        <section id="contact" className="py-24 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4" style={{ color: '#1C1C37' }}>
              聯絡我們
            </h2>
            <p className="text-center mb-16" style={{ color: '#666687' }}>歡迎隨時與我們聯繫</p>
            <div className="flex flex-wrap justify-center gap-6">
              {email && (
                <a href={`mailto:${email}`}
                  className="flex items-center gap-4 px-8 py-5 rounded-2xl transition-all hover:shadow-md"
                  style={{ border: '1px solid #DCDCE4' }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: '#EAE9FF' }}>✉️</div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#8E8EA9' }}>Email</p>
                    <p className="font-semibold" style={{ color: '#1C1C37' }}>{email}</p>
                  </div>
                </a>
              )}
              {phone && (
                <a href={`tel:${phone}`}
                  className="flex items-center gap-4 px-8 py-5 rounded-2xl transition-all hover:shadow-md"
                  style={{ border: '1px solid #DCDCE4' }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: '#EAE9FF' }}>📞</div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#8E8EA9' }}>電話</p>
                    <p className="font-semibold" style={{ color: '#1C1C37' }}>{phone}</p>
                  </div>
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="py-10 px-6 text-center" style={{ background: '#1C1C37' }}>
        <div className="flex flex-col items-center gap-3">
          {logoUrl && (
            <Image src={logoUrl} alt={name} width={32} height={32} className="rounded-md opacity-80" />
          )}
          <p className="text-sm" style={{ color: '#666687' }}>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
