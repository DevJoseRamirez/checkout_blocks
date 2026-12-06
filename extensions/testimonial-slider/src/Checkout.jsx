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

// Checkout extensions can't use custom CSS/hex colors; icons accept these tones.
const TONES = ['auto', 'neutral', 'info', 'success', 'warning', 'critical', 'custom'];

// "4.5/5.0" -> 4.5 ; "5" -> 5 ; falls back to 5.
function parseRating(rating) {
  const n = parseFloat(rating);
  return Number.isNaN(n) ? 5 : Math.max(0, Math.min(5, n));
}

function Stars({ value, tone }) {
  return (
    <s-stack direction="inline" gap="none" alignItems="center">
      {[0, 1, 2, 3, 4].map((i) => {
        const type = value >= i + 1 ? 'star-filled' : value >= i + 0.5 ? 'star-half' : 'star';
        return <s-icon key={i} type={type} tone={type === 'star' ? 'neutral' : tone} size="small" />;
      })}
    </s-stack>
  );
}

function Extension() {
  const s = shopify.settings.value;
  const title = s.section_title || 'Proven by Experience';
  const starTone = TONES.includes(s.star_tone) ? s.star_tone : 'success';
  // Blank uses the default; type "none" to hide the label.
  const verifiedLabel = s.verified_label === 'none' ? '' : s.verified_label || 'Verified customer';

  const reviews = [1, 2, 3, 4].map((n, idx) => ({
    img: s[`r${n}_image_url`] || '',
    rating: s[`r${n}_rating`] || DEFAULTS[idx].rating,
    text: s[`r${n}_text`] || DEFAULTS[idx].text,
    name: s[`r${n}_name`] || DEFAULTS[idx].name,
  })).filter((r) => r.text);

  if (reviews.length === 0) return null;

  return (
    <s-stack gap="base">
      <s-heading>{title}</s-heading>

      {/* Native horizontal free-scroll with built-in shadow indicator */}
      <s-scroll-box overflow="auto hidden">
        <s-stack direction="inline" gap="base">
          {reviews.map((r, i) => (
            <s-box key={i} minInlineSize="240px" maxInlineSize="240px" border="base" borderRadius="base" overflow="hidden">
              <s-stack gap="none">
                {r.img && (
                  <s-box inlineSize="240px" blockSize="150px" overflow="hidden">
                    <s-image src={r.img} alt={r.name} objectFit="cover" />
                  </s-box>
                )}
                <s-box padding="base">
                  <s-stack gap="small-300">
                    <s-stack direction="inline" gap="small-400" alignItems="center">
                      <Stars value={parseRating(r.rating)} tone={starTone} />
                      <s-text type="strong">{r.rating}</s-text>
                    </s-stack>
                    <s-text type="small">{r.text}</s-text>
                    <s-stack direction="inline" gap="small-300" alignItems="center">
                      <s-text type="strong">{r.name}</s-text>
                      {verifiedLabel && <s-text type="small" color="subdued">{verifiedLabel}</s-text>}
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
