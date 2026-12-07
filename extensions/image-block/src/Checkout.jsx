import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

// Checkout has no CSS "height: auto". The equivalent is a full-width image with
// the image's own width/height ratio, so the height follows the width.
// No ratio = height auto (image shows at its natural shape, scaled to fit).
const DEFAULT_RATIO = null;

function parseRatio(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(?:[\/x:]\s*(\d+(?:\.\d+)?))?\s*$/i.exec(value || '');
  if (!match) return DEFAULT_RATIO;
  const w = parseFloat(match[1]);
  const h = match[2] ? parseFloat(match[2]) : 1;
  return w > 0 && h > 0 ? `${w}/${h}` : DEFAULT_RATIO;
}

const DEFAULT_MAX_WIDTH = '90%';

// "80%" -> "80%", "400" or "400px" -> "400px", "0" -> null (always fill).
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
  const altText = s.alt_text || '';
  const maxWidth = parseMaxWidth(s.max_width);
  const aspectRatio = parseRatio(s.aspect_ratio);

  if (!imageUrl) return null;

  const image = (
    <s-image src={imageUrl} alt={altText} inlineSize={aspectRatio ? 'fill' : 'auto'} aspectRatio={aspectRatio || undefined} objectFit="contain" />
  );

  if (!maxWidth) return image;

  // Fills the width up to maxWidth (e.g. 80% of the column, or a px cap), centered.
  return (
    <s-stack alignItems="center">
      <s-box inlineSize="100%" maxInlineSize={maxWidth}>
        {image}
      </s-box>
    </s-stack>
  );
}
