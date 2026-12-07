import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

// The guarantee is a designed image so it can use exact brand colors, which
// checkout components can't. Full width; height follows the image's ratio.
// No ratio = height auto (image shows at its natural shape, scaled to fit).
const DEFAULT_RATIO = null;

// "1000/250", "1000x250" or "4" -> "1000/250" / "4/1"
function parseRatio(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(?:[\/x:]\s*(\d+(?:\.\d+)?))?\s*$/i.exec(value || '');
  if (!match) return DEFAULT_RATIO;
  const w = parseFloat(match[1]);
  const h = match[2] ? parseFloat(match[2]) : 1;
  return w > 0 && h > 0 ? `${w}/${h}` : DEFAULT_RATIO;
}

// "90%" -> "90%", "400"/"400px" -> "400px"; blank, 0 or 100% -> null (full width).
function parseMaxWidth(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(%|px)?\s*$/i.exec(value || '');
  if (!match) return null;
  const n = parseFloat(match[1]);
  if (n <= 0) return null;
  if (match[2] === '%') return n >= 100 ? null : `${n}%`;
  return `${n}px`;
}

function Extension() {
  const s = shopify.settings.value;
  const imageUrl = s.image_url || '';
  const altText = s.alt_text || '365-Day Money-Back Guarantee';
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
