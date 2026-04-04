import type { BlockData } from '@/lib/strapi';

interface StatItem { number: string; unit?: string; label: string; description?: string; }
interface Props { block: BlockData; }

export function TestimonialsRenderer({ block }: Props) {
  const c = block.content as { title?: string; items?: StatItem[] } | undefined;
  const items = c?.items ?? [];

  return (
    <section className="py-12 px-5 sm:px-8 sm:py-20 lg:px-12" style={{ background: 'var(--color-heading, #1C1C37)' }}>
      <div className="max-w-5xl mx-auto">
        {c?.title && (
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 sm:mb-12 pl-4"
            style={{ borderLeft: '4px solid var(--color-primary, #E8820C)' }}>
            {c.title}
          </h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item, i) => (
            <div key={i} className="p-5 sm:p-8 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <p className="text-3xl sm:text-4xl font-bold mb-1" style={{ color: 'var(--color-primary, #E8820C)' }}>
                {item.number}
                <span className="text-xl sm:text-2xl ml-1 font-normal">{item.unit}</span>
              </p>
              <div className="w-8 h-0.5 my-3" style={{ background: 'var(--color-primary, #E8820C)' }} />
              <p className="font-semibold text-white mb-1">{item.label}</p>
              {item.description && (
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
