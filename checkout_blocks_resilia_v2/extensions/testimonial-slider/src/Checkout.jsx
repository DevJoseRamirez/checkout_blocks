import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

const DEFAULTS = [
  {
    rating: '5.0/5.0',
    name: 'Michael K. (52)',
    text: "I've struggled with hair loss for the last 10 years. This is the only thing that has actually slowed it down and I do see new growth. Simple, natural, effective.",
  },
  {
    rating: '5.0/5.0',
    name: 'Sarah H. (43)',
    text: 'After using this for 3 months for my thinning hair, I genuinely feel more confident. The fullness is coming back and my part is filling in.',
  },
  {
    rating: '5.0/5.0',
    name: 'Nicolas J. (35)',
    text: 'I saw the signs of hair loss early and got on it. Super easy to take, all natural, and I am loving the results. Overall great product.',
  },
  {
    rating: '5.0/5.0',
    name: 'Andrew D. (28)',
    text: 'The money-back guarantee made it a no brainer. This brand stands by their product and I now understand why. Super happy with my results.',
  },
];

function Extension() {
  const s = shopify.settings.value;
  const title = s.section_title || 'Proven by Experience';
  const starColor = s.star_color || '#1f5c3d';
  const verifiedLabel = s.verified_label ?? 'Verified customer';

  const reviews = [1, 2, 3, 4]
    .map((n, idx) => ({
      img: s['r' + n + '_image_url'] || '',
      rating: s['r' + n + '_rating'] || DEFAULTS[idx].rating,
      text: s['r' + n + '_text'] || DEFAULTS[idx].text,
      name: s['r' + n + '_name'] || DEFAULTS[idx].name,
    }))
    .filter((r) => r.text);

  if (reviews.length === 0) return null;

  const starRow = (
    <s-stack direction="inline" gap="none" alignItems="center">
      <s-icon type="star-filled" style={'color:' + starColor} />
      <s-icon type="star-filled" style={'color:' + starColor} />
      <s-icon type="star-filled" style={'color:' + starColor} />
      <s-icon type="star-filled" style={'color:' + starColor} />
      <s-icon type="star-filled" style={'color:' + starColor} />
    </s-stack>
  );

  return (
    <s-stack gap="base">
      <s-text emphasis="bold" size="large">{title}</s-text>

      <s-scroll-box overflow="auto hidden">
        <s-stack direction="inline" gap="base">
          {reviews.map((r, i) => (
            <s-box key={i} minInlineSize="240px" maxInlineSize="240px" border="base" borderRadius="base" overflow="hidden">
              <s-stack gap="none">
                {r.img ? (
                  <s-box inlineSize="240px" blockSize="150px" overflow="hidden">
                    <s-image src={r.img} alt={r.name} fit="cover" />
                  </s-box>
                ) : null}
                <s-box padding="base">
                  <s-stack gap="small-300">
                    <s-stack direction="inline" gap="small-400" alignItems="center">
                      {starRow}
                      <s-text size="small" emphasis="bold">{r.rating}</s-text>
                    </s-stack>
                    <s-text size="small">{r.text}</s-text>
                    <s-stack direction="inline" gap="small-300" alignItems="center">
                      <s-text size="small" emphasis="bold">{r.name}</s-text>
                      {verifiedLabel ? <s-text size="small" color="subdued">{verifiedLabel}</s-text> : null}
                    </s-stack>
                  </s-stack>
                </s-box>
              </s-stack>
            </s-box>
          ))}
        </s-stack>
      </s-scroll-box>
    </s-stack>
  );
}
