import { Page, Card, Button, TextField, BlockStack } from "@shopify/polaris";
import { useState } from "react";

export default function CogsPage() {
  const [shipping, setShipping] = useState("");

  return (
    <Page title="COGS Update">
      <BlockStack gap="400">

        <Card>
          <BlockStack gap="300">
            <h2>Upload Purchase Order</h2>

            <input type="file" />

            <TextField
              label="Total Shipping Cost"
              value={shipping}
              onChange={setShipping}
              autoComplete="off"
            />

            <Button variant="primary">
              Calculate Landed Cost
            </Button>
          </BlockStack>
        </Card>

      </BlockStack>
    </Page>
  );
}