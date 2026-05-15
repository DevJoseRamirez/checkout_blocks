import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect, useCallback } from 'preact/hooks';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const durationMinutes = parseInt(shopify.settings.value.duration_minutes, 10) || 5;
  const durationSeconds = durationMinutes * 60;
  const message = shopify.settings.value.message_text || 'Due to high demand your order is reserved for:';
  const expiredMessage = shopify.settings.value.expired_text || 'Your reservation has expired. Complete your order now!';
  const tone = shopify.settings.value.banner_tone || 'critical';

  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft > 0]);

  const formatTime = useCallback((totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  if (secondsLeft <= 0) {
    return (
      <s-banner tone={tone}>
        <s-text type="strong" emphasis="bold">{expiredMessage}</s-text>
      </s-banner>
    );
  }

  return (
    <s-banner tone={tone}>
      <s-text type="strong" emphasis="bold">{message} {formatTime(secondsLeft)}</s-text>
    </s-banner>
  );
}