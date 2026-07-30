import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { authenticate } from "../shopify.server";

export async function loader({ request }) {
  const { admin } = await authenticate.admin(request);

  const query = `
    query {
      purchaseOrders(first: 10) {
        edges {
          node {
            id
            name
          }
        }
      }
    }
  `;

  try {
    const response = await admin.graphql(query);
    const data = await response.json();

    return json({
      success: true,
      data,
    });
  } catch (error) {
    return json({
      success: false,
      error: error.message,
    });
  }
}

export default function PurchaseOrders() {
  const result = useLoaderData();

  return (
    <div style={{ padding: 20 }}>
      <h1>Purchase Orders Test</h1>

      <pre>
        {JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
}