import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

// Checkout extensions can't use custom CSS/hex colors; icons accept these tones.
const TONES = ['auto', 'neutral', 'info', 'success', 'warning', 'critical', 'custom'];

function Extension() {
  const s = shopify.settings.value;
  const title = s.guarantee_title || '365-Day Money-Back Guarantee';
  const subtitle = s.guarantee_subtitle || "Feel the difference or we'll make it right.";
  const iconUrl = s.guarantee_icon_url || '';
  const accentTone = TONES.includes(s.accent_tone) ? s.accent_tone : 'success';

  return (
    <s-box background="subdued" borderRadius="base" padding="base" border="base">
      <s-stack direction="inline" gap="base" alignItems="center">
        {iconUrl ? (
          <s-box inlineSize="36px" blockSize="36px">
            <s-image src={iconUrl} alt={title} objectFit="contain" />
          </s-box>
        ) : (
          <s-icon type="check-circle-filled" tone={accentTone} size="large-100" />
        )}
        <s-stack gap="small-500">
          <s-text type="strong">{title}</s-text>
          <s-text type="small" color="subdued">{subtitle}</s-text>
        </s-stack>
      </s-stack>
    </s-box>
  );
}
