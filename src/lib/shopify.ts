const store = import.meta.env.PUBLIC_SHOPIFY_STORE;
const token = import.meta.env.PUBLIC_SHOPIFY_TOKEN;
const endpoint = `https://${store}/api/2024-01/graphql.json`;

export async function shopifyFetch(query: string, variables: Record<string, any> = {}) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({ query, variables }),
  });
  return res.json();
}

// Samlingen "Spice 99 Recordings" i Shopify (alla med taggen s99), i den ordning Hanna sorterat den manuellt.
export const ALL_PRODUCTS_QUERY = `
  query @inContext(country: SE) {
    collection(handle: "spice-99-recordings") {
    products(first: 50, sortKey: COLLECTION_DEFAULT) {
      edges {
        node {
          id
          title
          handle
          availableForSale
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          tags
          vendor
          featuredImage {
            url
            altText
          }
        }
      }
    }
    }
  }
`;

export const PRODUCT_QUERY = `
  query GetProduct($handle: String!) @inContext(country: SE) {
    product(handle: $handle) {
      id
      title
      handle
      descriptionHtml
      material: metafield(namespace: "custom", key: "material") { value }
      care: metafield(namespace: "custom", key: "care") { value }
      manufacturer: metafield(namespace: "custom", key: "manufacturer") { value }
      images(first: 10) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;
