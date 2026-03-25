import type { ThemeConfig } from './strapi';

export function generateThemeCSS(theme?: ThemeConfig): string {
  const primary = theme?.primaryColor || '#3B82F6';
  const secondary = theme?.secondaryColor || '#10B981';
  const font = theme?.fontFamily || 'Noto Sans TC';

  const radiusMap: Record<string, string> = {
    none: '0px',
    small: '4px',
    medium: '8px',
    large: '16px',
    full: '9999px',
  };
  const radius = radiusMap[theme?.borderRadius || 'medium'] || '8px';

  return `
    :root {
      --color-primary: ${primary};
      --color-secondary: ${secondary};
      --border-radius: ${radius};
      --font-family: '${font}', sans-serif;
    }
  `;
}
