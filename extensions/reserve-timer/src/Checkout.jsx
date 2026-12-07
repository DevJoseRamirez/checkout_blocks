import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect, useCallback } from 'preact/hooks';

export default async () => {
  render(<Extension />, document.body);
};

// Checkout extensions can't use custom CSS/hex colors: text and icons use tones,
// boxes can only be transparent / subdued (light gray) / base.
const TONES = ['auto', 'neutral', 'info', 'success', 'warning', 'critical', 'custom'];
const BANNER_TONES = ['auto', 'info', 'success', 'warning', 'critical'];
// Block narrower than this shows the mobile header image.
const MOBILE_BREAKPOINT = '500px';
// No ratio = height auto (image shows at its natural shape, scaled to fit).
const DEFAULT_HEADER_RATIO = null;

// "853/56", "853x56" or "12" -> "853/56" / "12/1"
function parseRatio(value) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(?:[\/x:]\s*(\d+(?:\.\d+)?))?\s*$/i.exec(value || '');
  if (!match) return DEFAULT_HEADER_RATIO;
  const w = parseFloat(match[1]);
  const h = match[2] ? parseFloat(match[2]) : 1;
  return w > 0 && h > 0 ? `${w}/${h}` : DEFAULT_HEADER_RATIO;
}

function Extension() {
  const s = shopify.settings.value;
  // Blank uses the default; type "none" to hide the header.
  const bannerText = s.banner_text === 'none' ? '' : s.banner_text || 'CYBER MONDAY SALE DISCOUNT APPLIED';
  const headerImageUrl = s.header_image_url || '';
  const headerRatio = parseRatio(s.header_image_size);
  const mobileImageUrl = s.header_image_url_mobile || '';
  const mobileRatio = parseRatio(s.header_image_size_mobile);
  const tone = TONES.includes(s.banner_tone) ? s.banner_tone : 'success';
  const durationMinutes = parseInt(s.duration_minutes, 10) || 5;
  const durationSeconds = durationMinutes * 60;
  const message = s.message_text || 'Your order is reserved for:';
  const expiredMessage = s.expired_text || 'Complete your order soon to keep your discount!';

  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft > 0]);

  const formatTime = useCallback((total) => {
    const m = Math.floor(total / 60);
    const sec = total % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }, []);

  const countdownLine =
    secondsLeft <= 0 ? expiredMessage : `${message} ${formatTime(secondsLeft)} minutes`;

  // Header: an uploaded image (exact brand look) or the green banner with text.
  let header = null;
  const headerImage = (url, ratio) => (
    <s-image
      src={url}
      alt={bannerText}
      inlineSize={ratio ? 'fill' : 'auto'}
      aspectRatio={ratio || undefined}
      objectFit="contain"
    />
  );
  if (headerImageUrl && mobileImageUrl) {
    // Both loaded; the block's own width decides which one shows.
    header = (
      <s-query-container>
        <s-box display={`@container (inline-size > ${MOBILE_BREAKPOINT}) auto, none`}>
          {headerImage(headerImageUrl, headerRatio)}
        </s-box>
        <s-box display={`@container (inline-size > ${MOBILE_BREAKPOINT}) none, auto`}>
          {headerImage(mobileImageUrl, mobileRatio)}
        </s-box>
      </s-query-container>
    );
  } else if (headerImageUrl || mobileImageUrl) {
    header = headerImage(headerImageUrl || mobileImageUrl, headerImageUrl ? headerRatio : mobileRatio);
  } else if (bannerText) {
    // Green banner: the only component with a colored fill. Its own corners are
    // always rounded (not adjustable in checkout).
    header = <s-banner tone={BANNER_TONES.includes(tone) ? tone : 'success'} heading={bannerText} />;
  }

  // Outer box rounds the corners and clips the header. A header image gets a
  // square bottom edge; the banner keeps its own rounded corners.
  return (
    <s-box border="base" borderRadius="base" overflow="hidden">
      <s-stack gap="none">
        {header}

        <s-box padding="small-100 base">
          <s-stack direction="inline" gap="small-300" alignItems="center" justifyContent="center">
            <s-icon type="info" tone={tone} />
            <s-text type="strong" tone={tone}>{countdownLine}</s-text>
          </s-stack>
        </s-box>
      </s-stack>
    </s-box>
  );
}
