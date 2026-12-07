import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

// The rating row is a designed image so it can use exact brand colors, which
// checkout components can't. Height follows the image's ratio.
// No ratio = height auto (image shows at its natural shape, scaled to fit).
const DEFAULT_RATIO = null;
const DEFAULT_MAX_WIDTH = '90%';

// "853/56", "853x56" or "15" -> "853/56" / "15/1"
function parseRatio(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(?:[\/x:]\s*(\d+(?:\.\d+)?))?\s*$/i.exec(value || '');
  if (!match) return DEFAULT_RATIO;
  const w = parseFloat(match[1]);
  const h = match[2] ? parseFloat(match[2]) : 1;
  return w > 0 && h > 0 ? `${w}/${h}` : DEFAULT_RATIO;
}

// "90%" -> "90%", "400"/"400px" -> "400px"; 0 or 100% -> null (full width); blank -> default.
function parseMaxWidth(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(%|px)?\s*$/i.exec(value || '');
  if (!match) return DEFAULT_MAX_WIDTH;
  const n = parseFloat(match[1]);
  if (n <= 0) return null;
  if (match[2] === '%') return n >= 100 ? null : `${n}%`;
  return `${n}px`;
}

function Extension() {
  const s = shopify.settings.value;
  const imageUrl = s.image_url || '';
  const altText = s.alt_text || 'Rated 5 stars by over 100,000 happy customers';
  const ratio = parseRatio(s.image_size);
  const maxWidth = parseMaxWidth(s.max_width);

  if (!imageUrl) return null;

  const image = (
    <s-image src={imageUrl} alt={altText} inlineSize={ratio ? 'fill' : 'auto'} aspectRatio={ratio || undefined} objectFit="contain" />
  );

  if (!maxWidth) return image;

  return (
    <s-stack alignItems="center">
      <s-box inlineSize="100%" maxInlineSize={maxWidth}>
        {image}
      </s-box>
    </s-stack>
  );
}
