import type {
  CreateProductData,
  ProductPagination,
  SearchProductsOptions,
  UpdateProductData,
} from "./product.types";

/*
 * DEMO MODE
 *
 * Database operations are disabled.
 * Product data should be provided by the
 * frontend's local/static data source.
 */

type CursorData = {
  id: number;
  value?: string;
};

function encodeCursor(data: CursorData): string {
  return Buffer.from(
    JSON.stringify(data),
    "utf-8"
  ).toString("base64url");
}

function decodeCursor(
  cursor: string
): CursorData | null {
  try {
    const decoded = Buffer.from(
      cursor,
      "base64url"
    ).toString("utf-8");

    const data = JSON.parse(decoded);

    if (
      !data ||
      typeof data.id !== "number" ||
      !Number.isInteger(data.id) ||
      data.id <= 0
    ) {
      return null;
    }

    return {
      id: data.id,
      value:
        typeof data.value === "string"
          ? data.value
          : undefined,
    };
  } catch {
    return null;
  }
}

function demoModeError(): Error {
  return new Error(
    "Product database operations are disabled in demo mode."
  );
}

function validateLimit(
  limit: number,
  max = 100
) {
  if (
    !Number.isInteger(limit) ||
    limit <= 0 ||
    limit > max
  ) {
    throw new Error(
      `Limit must be between 1 and ${max}`
    );
  }
}

/* =========================================================
   ADMIN PRODUCTS
   ========================================================= */

export async function findAdminProducts(options: {
  query?: string;
  categoryId?: number;
  cursor?: string;
  limit?: number;
  sort?: "newest" | "oldest";
}) {
  const {
    cursor,
    limit = 10,
  } = options;

  validateLimit(limit);

  if (cursor && !decodeCursor(cursor)) {
    throw new Error("Invalid cursor");
  }

  return {
    products: [],
    nextCursor: null,
    hasNextPage: false,
  };
}

/* =========================================================
   SINGLE PRODUCT
   ========================================================= */

export async function findProductById(
  id: number
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid product ID");
  }

  return null;
}

export async function findProductBySlug(
  slug: string
) {
  if (!slug.trim()) {
    throw new Error("Invalid product slug");
  }

  return null;
}

/* =========================================================
   PUBLIC PRODUCTS
   ========================================================= */

export async function findProducts(
  options: SearchProductsOptions
): Promise<ProductPagination> {
  const {
    cursor,
    limit = 20,
  } = options;

  validateLimit(limit, 100);

  if (cursor && !decodeCursor(cursor)) {
    throw new Error("Invalid cursor");
  }

  return {
    products: [],
    nextCursor: null,
    hasNextPage: false,
  };
}

/* =========================================================
   SPECIAL PRODUCT QUERIES
   ========================================================= */

export async function findPopularProducts(
  limit: number
) {
  validateLimit(limit);

  return [];
}

export async function findFeaturedProducts(
  limit: number
) {
  validateLimit(limit);

  return [];
}

export async function findNewestProducts(
  limit: number
) {
  validateLimit(limit);

  return [];
}

/* =========================================================
   CREATE PRODUCT
   ========================================================= */

export async function createProduct(
  data: CreateProductData
) {
  if (!data.title.trim()) {
    throw new Error("Product title is required");
  }

  if (!data.slug.trim()) {
    throw new Error("Product slug is required");
  }

  throw demoModeError();
}

/* =========================================================
   UPDATE PRODUCT
   ========================================================= */

export async function updateProduct(
  id: number,
  data: UpdateProductData
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid product ID");
  }

  throw demoModeError();
}

/* =========================================================
   PRODUCT STATUS
   ========================================================= */

export async function deleteProduct(
  id: number
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid product ID");
  }

  throw demoModeError();
}

export async function permanentlyDeleteProduct(
  id: number
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid product ID");
  }

  throw demoModeError();
}

export async function setProductFeatured(
  id: number,
  isFeatured: boolean
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid product ID");
  }

  throw demoModeError();
}

/* =========================================================
   VARIANT STOCK
   ========================================================= */

export async function findProductVariantById(
  id: number
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid variant ID");
  }

  return null;
}

export async function updateProductVariantStock(
  variantId: number,
  count: number
) {
  if (
    !Number.isInteger(variantId) ||
    variantId <= 0
  ) {
    throw new Error("Invalid variant ID");
  }

  if (!Number.isInteger(count) || count < 0) {
    throw new Error("Invalid stock count");
  }

  throw demoModeError();
}

/* =========================================================
   PURCHASE COUNT
   ========================================================= */

export async function incrementPurchaseCount(
  id: number,
  amount = 1
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid product ID");
  }

  if (!Number.isInteger(amount) || amount <= 0) {
    throw new Error("Invalid purchase amount");
  }

  throw demoModeError();
}