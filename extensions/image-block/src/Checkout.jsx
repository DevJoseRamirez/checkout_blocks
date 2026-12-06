import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

// Checkout has no CSS "height: auto". The equivalent is a full-width image with
// the image's own width/height ratio, so the height follows the width.
const DEFAULT_RATIO = '853/56';

function parseRatio(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(?:[\/x:]\s*(\d+(?:\.\d+)?))?\s*$/i.exec(value || '');
  if (!match) return DEFAULT_RATIO;
  const w = parseFloat(match[1]);
  const h = match[2] ? parseFloat(match[2]) : 1;
  return w > 0 && h > 0 ? `${w}/${h}` : DEFAULT_RATIO;
}

function Extension() {
  const s = shopify.settings.value;
  const imageUrl = s.image_url || '';
  const altText = s.alt_text || '';
  const maxWidth = parseInt(s.max_width, 10);
  const aspectRatio = parseRatio(s.aspect_ratio);

  if (!imageUrl) return null;

  const image = (
    <s-image src={imageUrl} alt={altText} inlineSize="fill" aspectRatio={aspectRatio} objectFit="contain" />
  );

  return Number.isNaN(maxWidth) ? image : <s-box maxInlineSize={`${maxWidth}px`}>{image}</s-box>;
}
