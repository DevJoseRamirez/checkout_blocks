import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

const MAX_IMAGES = 6;
// Card width as a share of the checkout column, so the next card peeks in.
const DEFAULT_WIDTH = '70%';
const DEFAULT_MAX_WIDTH = '260px';
const DEFAULT_RATIO = '4/5';

// "1080/1350", "1080x1350" or "0.8" -> "1080/1350" / "0.8/1"
function parseRatio(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(?:[\/x:]\s*(\d+(?:\.\d+)?))?\s*$/i.exec(value || '');
  if (!match) return DEFAULT_RATIO;
  const w = parseFloat(match[1]);
  const h = match[2] ? parseFloat(match[2]) : 1;
  return w > 0 && h > 0 ? `${w}/${h}` : DEFAULT_RATIO;
}

// "70%" -> "70%", "260"/"260px" -> "260px"; blank/invalid -> fallback; 0 -> null.
function parseWidth(value, fallback) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(%|px)?\s*$/i.exec(value || '');
  if (!match) return fallback;
  const n = parseFloat(match[1]);
  if (n <= 0) return null;
  return match[2] === '%' ? `${Math.min(n, 100)}%` : `${n}px`;
}

function Extension() {
  const s = shopify.settings.value;
  const title = s.section_title === 'none' ? '' : s.section_title || 'Proven by Experience';
  const width = parseWidth(s.image_width, DEFAULT_WIDTH) || DEFAULT_WIDTH;
  const maxWidth = parseWidth(s.max_width, DEFAULT_MAX_WIDTH); // 0 = no cap
  // e.g. min(70%, 260px): 70% of the column, never wider than 260px.
  const column = maxWidth ? `min(${width}, ${maxWidth})` : width;
  const ratio = parseRatio(s.image_size);

  const images = [];
  for (let n = 1; n <= MAX_IMAGES; n++) {
    const url = s[`image_url_${n}`];
    if (url) images.push({ url, alt: s[`image_alt_${n}`] || '' });
  }

  if (images.length === 0) return null;

  return (
    <s-stack gap="base">
      {title && <s-heading>{title}</s-heading>}

      {/* One non-wrapping row of images that free-scrolls sideways. overflow is "block inline". */}
      <s-scroll-box overflow="hidden auto">
        <s-grid gridTemplateColumns={`repeat(${images.length}, ${column})`} gap="base">
          {images.map((img, i) => (
            <s-box key={i} inlineSize="100%" borderRadius="base" overflow="hidden">
              <s-image src={img.url} alt={img.alt} inlineSize="fill" aspectRatio={ratio} objectFit="contain" />
            </s-box>
          ))}
        </s-grid>
      </s-scroll-box>
    </s-stack>
  );
}
