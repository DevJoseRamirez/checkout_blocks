import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

// Checkout extensions can't use custom CSS/hex colors; icons accept these tones.
const TONES = ['auto', 'neutral', 'info', 'success', 'warning', 'critical', 'custom'];

function Extension() {
  const s = shopify.settings.value;
  const parsed = parseInt(s.star_count, 10);
  const starCount = Number.isNaN(parsed) ? 5 : Math.max(0, Math.min(5, parsed));
  const headline = s.headline || 'Over 100,000+ Happy Customers';
  const starTone = TONES.includes(s.star_tone) ? s.star_tone : 'warning';

  const avatarUrl = s.avatar_url || '';

  return (
    <s-stack direction="inline" gap="small-200" alignItems="center">
      <s-stack direction="inline" gap="none" alignItems="center">
        {[0, 1, 2, 3, 4].map((i) =>
          i < starCount ? (
            <s-icon key={i} type="star-filled" tone={starTone} size="small" />
          ) : (
            <s-icon key={i} type="star" tone="neutral" size="small" />
          )
        )}
      </s-stack>

      {/* Avatar cluster: one wide image, scaled to fit a 72x24 slot */}
      {avatarUrl && (
        <s-box inlineSize="72px" blockSize="24px" overflow="hidden">
          <s-image src={avatarUrl} alt="Happy customers" objectFit="contain" />
        </s-box>
      )}

      <s-text type="strong">{headline}</s-text>
    </s-stack>
  );
}
