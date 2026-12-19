import type {
  CreateOrderData,
  GetOrdersOptions,
  OrderStatus,
  PaymentStatus,
} from "./order.types";

function validateUserId(userId: number) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error("Invalid user ID");
  }
}

function validateOrderId(orderId: number) {
  if (!Number.isInteger(orderId) || orderId <= 0) {
    throw new Error("Invalid order ID");
  }
}

function demoModeError(): Error {
  return new Error(
    "Order database operations are disabled in demo mode."
  );
}

function validateOrderData(data: CreateOrderData) {
  const firstName = data.firstName.trim();
  const lastName = data.lastName.trim();
  const phone = data.phone.trim();
  const address = data.address.trim();

  if (!firstName) {
    throw new Error("First name is required");
  }

  if (!lastName) {
    throw new Error("Last name is required");
  }

  if (!/^09\d{9}$/.test(phone)) {
    throw new Error(
      "Please enter your phone number using English digits only."
    );
  }

  if (!address) {
    throw new Error("Address is required");
  }

  if (address.length > 2000) {
    throw new Error("Address is too long");
  }

  return {
    firstName,
    lastName,
    phone,
    address,
  };
}

/*
 * Create order
 *
 * Database operations are disabled.
 * The frontend should handle demo checkout locally.
 */
export async function createNewOrder(
  userId: number,
  data: CreateOrderData
) {
  validateUserId(userId);

  validateOrderData(data);

  throw demoModeError();
}

/*
 * Get one order for the owner
 */
export async function getOrderByUser(
  orderId: number,
  userId: number
) {
  validateOrderId(orderId);
  validateUserId(userId);

  throw demoModeError();
}

/*
 * Get one order
 * ADMIN ONLY
 */
export async function getOrderById(
  orderId: number
) {
  validateOrderId(orderId);

  throw demoModeError();
}

/*
 * Change order status
 * ADMIN ONLY
 */
export async function changeOrderStatus(
  orderId: number,
  status: OrderStatus
) {
  validateOrderId(orderId);

  const validStatuses: OrderStatus[] = [
    "PENDING",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
    "REFUNDED",
  ];

  if (!validStatuses.includes(status)) {
    throw new Error("Invalid order status");
  }

  throw demoModeError();
}

/*
 * Change payment status
 * ADMIN ONLY
 */
export async function changePaymentStatus(
  orderId: number,
  paymentStatus: PaymentStatus
) {
  validateOrderId(orderId);

  const validStatuses: PaymentStatus[] = [
    "PENDING",
    "PAID",
    "FAILED",
    "REFUNDED",
  ];

  if (!validStatuses.includes(paymentStatus)) {
    throw new Error("Invalid payment status");
  }

  throw demoModeError();
}

/*
 * Normal user orders
 */
export async function getOrdersByUser(
  userId: number,
  limit = 20,
  cursor?: number
) {
  validateUserId(userId);

  if (
    !Number.isInteger(limit) ||
    limit <= 0 ||
    limit > 50
  ) {
    throw new Error("Invalid limit");
  }

  if (
    cursor !== undefined &&
    (!Number.isInteger(cursor) || cursor <= 0)
  ) {
    throw new Error("Invalid cursor");
  }

  return {
    orders: [],
    nextCursor: null,
    hasMore: false,
  };
}

/*
 * ADMIN ONLY
 */
export async function getOrders(
  options: GetOrdersOptions
) {
  const {
    userId,
    limit = 20,
    cursor,
  } = options;

  if (
    userId !== undefined &&
    (!Number.isInteger(userId) || userId <= 0)
  ) {
    throw new Error("Invalid user ID");
  }

  if (
    !Number.isInteger(limit) ||
    limit <= 0 ||
    limit > 50
  ) {
    throw new Error(
      "Order page size must be between 1 and 50"
    );
  }

  if (
    cursor !== undefined &&
    (!Number.isInteger(cursor) || cursor <= 0)
  ) {
    throw new Error("Invalid cursor");
  }

  return {
    orders: [],
    nextCursor: null,
    hasMore: false,
  };
}