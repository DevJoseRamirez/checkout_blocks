import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect, useCallback } from 'preact/hooks';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const s = shopify.settings.value;
  const bannerText = s.banner_text ?? 'CYBER MONDAY SALE DISCOUNT APPLIED';
  const brandColor = s.brand_color || '#1f5c3d';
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
    return m + ':' + sec.toString().padStart(2, '0');
  }, []);

  const countdownLine =
    secondsLeft <= 0 ? expiredMessage : message + ' ' + formatTime(secondsLeft) + ' minutes';

  return (
    <s-box border="base" borderRadius="base" overflow="hidden">
      <s-stack gap="none">
        {bannerText ? (
          <s-box padding="small-100" style={'background:' + brandColor}>
            <s-stack direction="inline" gap="small-300" alignItems="center">
              <s-icon type="discount" style="color:#ffffff" />
              <s-text emphasis="bold" style="color:#ffffff">{bannerText}</s-text>
            </s-stack>
          </s-box>
        ) : null}

        <s-box padding="small-100">
          <s-stack direction="inline" gap="small-300" alignItems="center">
            <s-icon type="clock" style={'color:' + brandColor} />
            <s-text size="small">{countdownLine}</s-text>
          </s-stack>
        </s-box>
      </s-stack>
    </s-box>
  );
}
