import { GET_PRODUCT_QUERY, GET_PRODUCTS_QUERY } from "./queries";

type ShopifyMoney = {
  amount: string;
  currencyCode: string;
};

type ShopifyImage = {
  url: string;
  altText: string | null;
};

type ShopifyGraphQLError = {
  message: string;
};

type ShopifyProductsResponse = {
  products: {
    edges: Array<{
      node: {
        id: string;
        handle: string;
        title: string;
        description: string;
        priceRange: {
          minVariantPrice: ShopifyMoney;
          maxVariantPrice: ShopifyMoney;
        };
        featuredImage: ShopifyImage | null;
      };
    }>;
  };
};

type ShopifyProductResponse = {
  product: {
    id: string;
    handle: string;
    title: string;
    description: string;
    images: {
      edges: Array<{
        node: ShopifyImage;
      }>;
    };
    priceRange: {
      minVariantPrice: ShopifyMoney;
      maxVariantPrice: ShopifyMoney;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          availableForSale: boolean;
          price: ShopifyMoney;
          compareAtPrice: ShopifyMoney | null;
          image: ShopifyImage | null;
        };
      }>;
    };
  } | null;
};

export type ProductCard = {
  id: string;
  handle: string;
  title: string;
  description: string;
  imageUrl: string | null;
  imageAlt: string;
  minPrice: ShopifyMoney;
  maxPrice: ShopifyMoney;
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: ShopifyMoney;
  compareAtPrice: ShopifyMoney | null;
  imageUrl: string | null;
  imageAlt: string;
};

export type ProductDetail = {
  id: string;
  handle: string;
  title: string;
  description: string;
  images: Array<{
    url: string;
    alt: string;
  }>;
  minPrice: ShopifyMoney;
  maxPrice: ShopifyMoney;
  variants: ProductVariant[];
};

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing ${name} environment variable.`);
  }

  return value;
}

const SHOPIFY_STORE_DOMAIN = getRequiredEnv("SHOPIFY_STORE_DOMAIN");
const SHOPIFY_STOREFRONT_ACCESS_TOKEN = getRequiredEnv(
  "SHOPIFY_STOREFRONT_ACCESS_TOKEN",
);
const SHOPIFY_GRAPHQL_API_VERSION = getRequiredEnv(
  "SHOPIFY_GRAPHQL_API_VERSION",
);

const SHOPIFY_STOREFRONT_API_URL = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_GRAPHQL_API_VERSION}/graphql.json`;

type ShopifyFetchArgs = {
  query: string;
  variables?: Record<string, unknown>;
};

type ShopifyFetchResponse<T> = {
  data?: T;
  errors?: ShopifyGraphQLError[];
};

export async function shopifyFetch<T>({
  query,
  variables = {},
}: ShopifyFetchArgs): Promise<T> {
  let response: Response;

  try {
    response = await fetch(SHOPIFY_STOREFRONT_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    });
  } catch {
    throw new Error("Network error while contacting Shopify Storefront API.");
  }

  if (!response.ok) {
    throw new Error(
      `Shopify API request failed (${response.status} ${response.statusText}).`,
    );
  }

  const result = (await response.json()) as ShopifyFetchResponse<T>;

  if (result.errors?.length) {
    const messages = result.errors.map((error) => error.message).join(" | ");
    throw new Error(`Shopify GraphQL error: ${messages}`);
  }

  if (!result.data) {
    throw new Error("Shopify response did not include a data payload.");
  }

  return result.data;
}

export async function getProducts(): Promise<ProductCard[]> {
  const data = await shopifyFetch<ShopifyProductsResponse>({
    query: GET_PRODUCTS_QUERY,
    variables: { first: 10 },
  });

  return data.products.edges.map(({ node }) => ({
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    imageUrl: node.featuredImage?.url ?? null,
    imageAlt: node.featuredImage?.altText ?? node.title,
    minPrice: node.priceRange.minVariantPrice,
    maxPrice: node.priceRange.maxVariantPrice,
  }));
}

export async function getProduct(handle: string): Promise<ProductDetail | null> {
  const data = await shopifyFetch<ShopifyProductResponse>({
    query: GET_PRODUCT_QUERY,
    variables: { handle },
  });

  if (!data.product) {
    return null;
  }

  return {
    id: data.product.id,
    handle: data.product.handle,
    title: data.product.title,
    description: data.product.description,
    images: data.product.images.edges.map(({ node }) => ({
      url: node.url,
      alt: node.altText ?? data.product?.title ?? "Product image",
    })),
    minPrice: data.product.priceRange.minVariantPrice,
    maxPrice: data.product.priceRange.maxVariantPrice,
    variants: data.product.variants.edges.map(({ node }) => ({
      id: node.id,
      title: node.title,
      availableForSale: node.availableForSale,
      price: node.price,
      compareAtPrice: node.compareAtPrice,
      imageUrl: node.image?.url ?? null,
      imageAlt: node.image?.altText ?? data.product?.title ?? node.title,
    })),
  };
}
