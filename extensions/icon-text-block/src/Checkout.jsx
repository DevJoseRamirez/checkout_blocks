import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};



function Extension() {
  const iconSize = shopify.settings.value.icon_size || '40';

  const rows = [
    {
      icon: shopify.settings.value.icon_1 || 'return',
      iconUrl: shopify.settings.value.icon_url_1 || '',
      heading: shopify.settings.value.heading_1 || 'GUARANTEES',
      body: shopify.settings.value.body_1 || 'Guarantee text',
    },
    {
      icon: shopify.settings.value.icon_2 || 'lock',
      iconUrl: shopify.settings.value.icon_url_2 || '',
      heading: shopify.settings.value.heading_2 || 'Secure Checkout',
      body: shopify.settings.value.body_2 || 'Secure checkout text',
    },
    {
      icon: shopify.settings.value.icon_3 || 'delivery',
      iconUrl: shopify.settings.value.icon_url_3 || '',
      heading: shopify.settings.value.heading_3 || 'Fast Shipping',
      body: shopify.settings.value.body_3 || 'Fast shipping text',
    },
  ];

  const activeRows = rows.filter(row => row.heading);
  if (activeRows.length === 0) return null;

  return (
    <s-stack gap="base">
      {activeRows.map((row, i) => (
        <s-grid
          gridTemplateColumns={`${iconSize}px 1fr`}
          gap="base"
          alignItems="center"
          key={i}
        >
          <s-grid-item>
            {row.iconUrl ? (
              <s-image
                src={row.iconUrl}
                alt={row.heading}
                inlineSize={`${iconSize}px`}
                blockSize={`${iconSize}px`}
                fit="contain"
              />
            ) : (
              row.icon && <s-icon type={row.icon} size="large-200" />
            )}
          </s-grid-item>
          <s-grid-item>
            <s-stack gap="extra-tight">
              <s-text emphasis="bold">{row.heading}</s-text>
              {row.body && (
                <s-text size="small" tone="subdued">{row.body}</s-text>
              )}
            </s-stack>
          </s-grid-item>
        </s-grid>
      ))}
    </s-stack>
  );
}