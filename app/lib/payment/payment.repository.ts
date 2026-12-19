export type DemoPaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED";

export interface DemoPayment {
  id: number;
  orderId: number;
  amount: number;
  authority: string;
  status: DemoPaymentStatus;
  transactionId: string | null;
  createdAt: Date;
  paidAt: Date | null;
}

const payments = new Map<number, DemoPayment>();

let nextPaymentId = 1;

export async function createPayment(data: {
  orderId: number;
  amount: number;
  authority: string;
}): Promise<DemoPayment> {
  const payment: DemoPayment = {
    id: nextPaymentId++,
    orderId: data.orderId,
    amount: data.amount,
    authority: data.authority,
    status: "PENDING",
    transactionId: null,
    createdAt: new Date(),
    paidAt: null,
  };

  payments.set(payment.id, payment);

  return { ...payment };
}

export async function findPaymentByAuthority(
  authority: string
): Promise<DemoPayment | null> {
  const payment = Array.from(payments.values()).find(
    (item) => item.authority === authority
  );

  return payment ? { ...payment } : null;
}

export async function markPaymentAsPaid(
  paymentId: number,
  transactionId: string
): Promise<DemoPayment | null> {
  const payment = payments.get(paymentId);

  if (!payment || payment.status !== "PENDING") {
    return null;
  }

  const updated: DemoPayment = {
    ...payment,
    status: "PAID",
    transactionId,
    paidAt: new Date(),
  };

  payments.set(paymentId, updated);

  return { ...updated };
}

export async function markPaymentAsFailed(
  paymentId: number
): Promise<DemoPayment | null> {
  const payment = payments.get(paymentId);

  if (!payment || payment.status !== "PENDING") {
    return null;
  }

  const updated: DemoPayment = {
    ...payment,
    status: "FAILED",
  };

  payments.set(paymentId, updated);

  return { ...updated };
}

export async function findPendingPaymentByOrder(
  orderId: number
): Promise<DemoPayment | null> {
  const payment = Array.from(payments.values())
    .filter(
      (item) =>
        item.orderId === orderId &&
        item.status === "PENDING"
    )
    .sort(
      (a, b) =>
        b.createdAt.getTime() -
        a.createdAt.getTime()
    )[0];

  return payment ? { ...payment } : null;
}