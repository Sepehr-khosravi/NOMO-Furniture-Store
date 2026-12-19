const DEFAULT_CART_PAGE_SIZE = 20;
const MAX_CART_PAGE_SIZE = 20;

type CartOptions = {
  cursor?: number;
  limit?: number;
};

function validateUserId(userId: number) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error("Invalid user ID");
  }
}

function validateItemId(itemId: number) {
  if (!Number.isInteger(itemId) || itemId <= 0) {
    throw new Error("Invalid cart item ID");
  }
}

function demoModeError(): Error {
  return new Error(
    "Cart database operations are disabled in demo mode. Use the client-side localStorage cart instead."
  );
}

/**
 * Returns an empty cart in demo mode.
 * Cart data is managed by the client using localStorage.
 */
export async function getUserCart(
  userId: number,
  options?: CartOptions
) {
  validateUserId(userId);

  const limit =
    options?.limit ?? DEFAULT_CART_PAGE_SIZE;

  if (
    !Number.isInteger(limit) ||
    limit <= 0 ||
    limit > MAX_CART_PAGE_SIZE
  ) {
    throw new Error(
      `Cart page size must be between 1 and ${MAX_CART_PAGE_SIZE}`
    );
  }

  const cursor = options?.cursor;

  if (
    cursor !== undefined &&
    (!Number.isInteger(cursor) || cursor <= 0)
  ) {
    throw new Error("Invalid cart cursor");
  }

  return {
    id: 0,
    items: [],
    totalItems: 0,
    nextCursor: null,
    hasMore: false,
  };
}

/**
 * Database cart creation is disabled in demo mode.
 */
export async function addProductToCart(
  userId: number,
  productId: number,
  quantity = 1,
  variantId: number | null = null
) {
  validateUserId(userId);

  if (!Number.isInteger(productId) || productId <= 0) {
    throw new Error("Invalid product ID");
  }

  if (
    variantId !== null &&
    (!Number.isInteger(variantId) || variantId <= 0)
  ) {
    throw new Error("Invalid variant ID");
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Quantity must be greater than zero");
  }

  throw demoModeError();
}

/**
 * Database cart updates are disabled in demo mode.
 */
export async function updateCartItem(
  userId: number,
  itemId: number,
  quantity: number
) {
  validateUserId(userId);
  validateItemId(itemId);

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Quantity must be greater than zero");
  }

  throw demoModeError();
}

/**
 * Database cart item deletion is disabled in demo mode.
 */
export async function removeProductFromCart(
  userId: number,
  itemId: number
) {
  validateUserId(userId);
  validateItemId(itemId);

  throw demoModeError();
}

/**
 * Database cart clearing is disabled in demo mode.
 */
export async function clearCart(userId: number) {
  validateUserId(userId);

  throw demoModeError();
}