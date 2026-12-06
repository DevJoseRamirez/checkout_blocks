import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect, useCallback } from 'preact/hooks';

export default async () => {
  render(<Extension />, document.body);
};

// Checkout extensions can't use custom CSS/hex colors; banners and icons use tones.
const BANNER_TONES = ['auto', 'info', 'success', 'warning', 'critical'];

function Extension() {
  const s = shopify.settings.value;
  // Blank uses the default; type "none" to hide the banner.
  const bannerText = s.banner_text === 'none' ? '' : s.banner_text || 'CYBER MONDAY SALE DISCOUNT APPLIED';
  const tone = BANNER_TONES.includes(s.banner_tone) ? s.banner_tone : 'success';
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

  return (
    <s-box border="base" borderRadius="base" overflow="hidden">
      <s-stack gap="none">
        {bannerText && <s-banner tone={tone} heading={bannerText} />}

        <s-box padding="small-100">
          <s-stack direction="inline" gap="small-300" alignItems="center">
            <s-icon type="clock" tone={tone} />
            <s-text type="small">{countdownLine}</s-text>
          </s-stack>
        </s-box>
      </s-stack>
    </s-box>
  );
}
