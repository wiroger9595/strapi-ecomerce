import type { BlockData } from '@/lib/strapi';

interface FeatureItem {
  icon?: string;
  title: string;
  description?: string;
}

interface Props {
  block: BlockData;
}

export function FeaturesRenderer({ block }: Props) {
  const c = block.content as { title?: string; description?: string; items?: FeatureItem[] } | undefined;
  const items = c?.items || [];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {c?.title && <h2 className="section-title">{c.title}</h2>}
        {c?.description && <p className="section-description">{c.description}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow text-center"
              style={{ borderRadius: 'var(--border-radius)' }}
            >
              <div className="text-4xl mb-4">{item.icon || '✨'}</div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              {item.description && (
                <p className="text-gray-500 leading-relaxed">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
