import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};



function Extension() {
  const iconSize = shopify.settings.value.icon_size || '40';

  const rows = [
    {
      icon: shopify.settings.value.icon_1 || 'gift',
      iconUrl: shopify.settings.value.icon_url_1 || 'https://cdn.shopify.com/s/files/1/0880/6173/9289/files/365-Day_Money-Back_Guarantee.png?v=1778889739',
      heading: shopify.settings.value.heading_1 || '365-Day Money-Back Guarantee',
      body: shopify.settings.value.body_1 || 'If you are not satisfied with your order, we’ll make it right!',
    },
    {
      icon: shopify.settings.value.icon_2 || 'lock',
      iconUrl: shopify.settings.value.icon_url_2 || 'https://cdn.shopify.com/s/files/1/0880/6173/9289/files/Secure_Checkout.png?v=1778889739',
      heading: shopify.settings.value.heading_2 || 'Secure Checkout',
      body: shopify.settings.value.body_2 || 'Safe and Secure Guaranteed! All information is encrypted and transmitted without risk using a Secure Socket Layer (SSL) protocol .',
    },
    {
      icon: shopify.settings.value.icon_3 || 'delivery',
      iconUrl: shopify.settings.value.icon_url_3 || 'https://cdn.shopify.com/s/files/1/0880/6173/9289/files/Over_75_000_Shipped_Products.png?v=1778889739',
      heading: shopify.settings.value.heading_3 || 'Over 75,000+ Shipped Products',
      body: shopify.settings.value.body_3 || 'Happy customers and real results',
    },
  ];

  const activeRows = rows.filter(row => row.heading);
  if (activeRows.length === 0) return null;

  return (
    <s-stack 
    // paddingBlock='base'
    gap="base" paddingBlockEnd="base">
      {activeRows.map((row, i) => (
        <s-grid
          gridTemplateColumns={'auto 1fr'}
          gap="base"
          alignItems="center"
          key={i}
        >
          <s-grid-item>
            {row.iconUrl ? (
          <s-stack inlineSize={`${iconSize}px`} blockSize={`${iconSize}px`}>
      <s-image
        src={row.iconUrl}
        alt={row.heading}
        objectFit="cover"
      />
    </s-stack>
            ) : (
              row.icon && <s-icon type={row.icon} size="large-100" />
            )}
          </s-grid-item>
          <s-grid-item>
              <s-stack gap="small-400">
              <s-heading type="strong" >{row.heading}</s-heading>
              {row.body && (
                <s-text color="subdued">{row.body}</s-text>
              )}
            </s-stack>
          </s-grid-item>
        </s-grid>
      ))}
    </s-stack>
  );
}