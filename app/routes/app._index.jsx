export default function Index() {
  return (
    <s-page heading="MTD Landed Cost Manager">
      <s-section heading="Welcome">
        <s-paragraph>
          Manage Shopify Purchase Orders and automatically calculate landed cost.
        </s-paragraph>
      </s-section>

      <s-section heading="Shopify Purchase Orders">
        <s-button variant="primary">
          Open Purchase Orders
        </s-button>

        <s-paragraph>
          Coming next:
        </s-paragraph>

        <s-unordered-list>
          <s-list-item>Select a Shopify Purchase Order</s-list-item>
          <s-list-item>Enter Freight / Import Costs</s-list-item>
          <s-list-item>Automatically calculate landed cost</s-list-item>
          <s-list-item>Update Shopify Cost per Item</s-list-item>
          <s-list-item>Update historical COGS</s-list-item>
        </s-unordered-list>
      </s-section>
    </s-page>
  );
}