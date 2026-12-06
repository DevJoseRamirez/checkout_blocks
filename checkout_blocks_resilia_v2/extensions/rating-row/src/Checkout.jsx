import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const s = shopify.settings.value;
  const starCount = Math.max(0, Math.min(5, parseInt(s.star_count, 10) || 5));
  const headline = s.headline || 'Over 100,000+ Happy Customers';
  const starColor = s.star_color || '#e8a33d';
  const avatarUrl = s.avatar_url || '';

  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <s-icon
        key={i}
        type={i < starCount ? 'star-filled' : 'star'}
        style={i < starCount ? 'color:' + starColor : undefined}
      />
    );
  }

  return (
    <s-stack direction="inline" gap="small-200" alignItems="center">
      <s-stack direction="inline" gap="none" alignItems="center">
        {stars}
      </s-stack>

      {avatarUrl ? (
        <s-box blockSize="24px" overflow="hidden">
          <s-image src={avatarUrl} alt="Happy customers" fit="contain" />
        </s-box>
      ) : null}

      <s-text emphasis="bold">{headline}</s-text>
    </s-stack>
  );
}
