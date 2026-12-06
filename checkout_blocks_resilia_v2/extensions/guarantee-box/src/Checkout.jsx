import '@shopify/ui-extensions/preact';
import { render } from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const s = shopify.settings.value;
  const title = s.guarantee_title || '365-Day Money-Back Guarantee';
  const subtitle = s.guarantee_subtitle || "Feel the difference or we'll make it right.";
  const iconUrl = s.guarantee_icon_url || '';
  const brandColor = s.brand_color || '#1f5c3d';

  return (
    <s-box background="subdued" borderRadius="base" padding="base" border="base">
      <s-stack direction="inline" gap="base" alignItems="center">
        <s-box inlineSize="36px" blockSize="36px">
          {iconUrl ? (
            <s-image src={iconUrl} alt={title} fit="contain" />
          ) : (
            <s-icon type="check-circle-filled" size="large-200" style={'color:' + brandColor} />
          )}
        </s-box>
        <s-stack gap="small-500">
          <s-text emphasis="bold">{title}</s-text>
          <s-text size="small" color="subdued">{subtitle}</s-text>
        </s-stack>
      </s-stack>
    </s-box>
  );
}
