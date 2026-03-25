import type { BlockData } from '@/lib/strapi';

interface TestimonialItem {
  name: string;
  role?: string;
  content: string;
}

interface Props {
  block: BlockData;
}

export function TestimonialsRenderer({ block }: Props) {
  const c = block.content as { title?: string; items?: TestimonialItem[] } | undefined;
  const items = c?.items || [];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {c?.title && <h2 className="section-title">{c.title}</h2>}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 shadow-sm"
              style={{ borderRadius: 'var(--border-radius)' }}
            >
              <p className="text-gray-600 leading-relaxed mb-6 italic">
                「{item.content}」
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-semibold">{item.name}</p>
                  {item.role && <p className="text-sm text-gray-500">{item.role}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
