import type { BlockData } from '@/lib/strapi';

interface Props { block: BlockData; }

export function CTARenderer({ block }: Props) {
  const c = block.content as {
    title?: string; description?: string;
    primaryButtonText?: string; primaryButtonLink?: string;
    secondaryButtonText?: string; secondaryButtonLink?: string;
    layout?: string; // 'centered' | 'split'
    buttonAlign?: string; // 'left' | 'center' | 'right'
  } | undefined;

  const layout = c?.layout ?? 'centered';
  const buttonAlign = c?.buttonAlign ?? 'center';

  const justifyButtons =
    buttonAlign === 'left'  ? 'justify-start' :
    buttonAlign === 'right' ? 'justify-end' :
                              'justify-center';

  const Buttons = () => (
    <div className={`flex flex-wrap gap-3 ${justifyButtons}`}>
      {c?.primaryButtonText && (
        <a href={c.primaryButtonLink || '#contact'}
          className="inline-block px-6 py-3 sm:px-10 sm:py-4 text-sm font-semibold text-white rounded transition-opacity hover:opacity-90"
          style={{ background: 'var(--color-primary, #E8820C)' }}>
          {c.primaryButtonText}
        </a>
      )}
      {c?.secondaryButtonText && (
        <a href={c.secondaryButtonLink || '#'}
          className="inline-block px-6 py-3 sm:px-10 sm:py-4 text-sm font-semibold rounded border transition-colors hover:opacity-80"
          style={{ color: 'var(--color-primary, #E8820C)', borderColor: 'var(--color-primary, #E8820C)', background: 'white' }}>
          {c.secondaryButtonText}
        </a>
      )}
    </div>
  );

  if (layout === 'split') {
    return (
      <section className="py-12 px-5 sm:px-8 md:py-20 lg:px-12" style={{ background: '#F5F7FA' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            {c?.title && (
              <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: 'var(--color-heading, #1C1C37)' }}>
                {c.title}
              </h2>
            )}
            {c?.description && (
              <p className="text-base" style={{ color: '#666' }}>{c.description}</p>
            )}
          </div>
          <div className="w-full md:w-auto shrink-0">
            <Buttons />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 px-5 sm:px-8 md:py-24 lg:px-12 text-center" style={{ background: '#F5F7FA' }}>
      <div className="max-w-3xl mx-auto">
        {c?.title && (
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-heading, #1C1C37)' }}>
            {c.title}
          </h2>
        )}
        {c?.description && (
          <p className="text-base mb-10" style={{ color: '#666' }}>{c.description}</p>
        )}
        <Buttons />
      </div>
    </section>
  );
}
