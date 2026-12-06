import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const s = shopify.settings.value;
  const iconSize = s.icon_size || '36';

  const rows = [
    { iconUrl: s.icon_url_1 || '', fallback: 'clipboard', heading: s.heading_1 || 'Third-Party Tested', body: s.body_1 || '' },
    { iconUrl: s.icon_url_2 || '', fallback: 'check-circle', heading: s.heading_2 || 'No Artificial Flavors', body: s.body_2 || '' },
    { iconUrl: s.icon_url_3 || '', fallback: 'truck', heading: s.heading_3 || 'Secure Shipping & Easy Returns', body: s.body_3 || '' },
  ].filter((r) => r.heading);

  if (rows.length === 0) return null;

  return (
    <s-stack gap="base">
      {rows.map((row, i) => (
        <s-grid gridTemplateColumns={iconSize + 'px 1fr'} gap="base" alignItems="center" key={i}>
          <s-grid-item>
            {row.iconUrl ? (
              <s-box inlineSize={iconSize + 'px'} blockSize={iconSize + 'px'}>
                <s-image src={row.iconUrl} alt={row.heading} objectFit="contain" />
              </s-box>
            ) : (
              <s-icon type={row.fallback} size="large-100" />
            )}
          </s-grid-item>
          <s-grid-item>
            <s-stack gap="small-500">
              <s-text type="strong">{row.heading}</s-text>
              {row.body ? <s-text type="small" color="subdued">{row.body}</s-text> : null}
            </s-stack>
          </s-grid-item>
        </s-grid>
      ))}
    </s-stack>
  );
}
