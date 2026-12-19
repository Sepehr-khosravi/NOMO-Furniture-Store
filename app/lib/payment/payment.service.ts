import { TestPaymentProvider } from "./test-payment.provider";

import {
  createPayment,
  findPaymentByAuthority,
  findPendingPaymentByOrder,
  markPaymentAsFailed,
  markPaymentAsPaid,
} from "./payment.repository";

const provider = new TestPaymentProvider();

function getCallbackUrl() {
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000";

  return `${appUrl.replace(/\/$/, "")}/payment/callback`;
}

/**
 * Create a simulated payment.
 *
 * No database or external payment gateway is used.
 */
export async function requestPaymentForUser(
  userId: number,
  orderId: number
) {
  if (
    !Number.isInteger(userId) ||
    userId <= 0
  ) {
    throw new Error("Invalid user");
  }

  if (
    !Number.isInteger(orderId) ||
    orderId <= 0
  ) {
    throw new Error("Invalid order ID");
  }

  const pendingPayment =
    await findPendingPaymentByOrder(orderId);

  if (pendingPayment) {
    await markPaymentAsFailed(
      pendingPayment.id
    );
  }

  // Demo amount: no real order or payment is accessed.
  const amount = 1;

  const payment =
    await provider.requestPayment({
      amount,
      callbackUrl: getCallbackUrl(),
      description: `Demo order #${orderId}`,
    });

  const createdPayment =
    await createPayment({
      orderId,
      amount,
      authority: payment.authority,
    });

  return {
    paymentId: createdPayment.id,
    authority: payment.authority,
    paymentUrl: payment.paymentUrl,
  };
}

/**
 * Cancel a simulated payment.
 */
export async function cancelPayment(
  authority: string
) {
  if (
    typeof authority !== "string" ||
    !authority.trim()
  ) {
    throw new Error("Invalid payment authority");
  }

  const payment =
    await findPaymentByAuthority(
      authority.trim()
    );

  if (!payment) {
    throw new Error("Payment not found");
  }

  if (payment.status === "PAID") {
    return {
      success: true,
      orderId: payment.orderId,
      referenceId: payment.transactionId,
      alreadyProcessed: true,
    };
  }

  await markPaymentAsFailed(payment.id);

  return {
    success: false,
    orderId: payment.orderId,
    status: "CANCELLED",
    message: "Demo payment was cancelled.",
  };
}

/**
 * Verify a simulated payment.
 */
export async function verifyPayment(
  authority: string
) {
  if (
    typeof authority !== "string" ||
    !authority.trim()
  ) {
    throw new Error("Invalid payment authority");
  }

  const payment =
    await findPaymentByAuthority(
      authority.trim()
    );

  if (!payment) {
    throw new Error("Payment not found");
  }

  if (payment.status === "PAID") {
    return {
      success: true,
      orderId: payment.orderId,
      referenceId: payment.transactionId,
      alreadyVerified: true,
    };
  }

  if (payment.status !== "PENDING") {
    return {
      success: false,
      orderId: payment.orderId,
      message: "Payment is no longer pending.",
    };
  }

  const verification =
    await provider.verifyPayment({
      authority: payment.authority,
      amount: payment.amount,
    });

  if (!verification.success) {
    await markPaymentAsFailed(payment.id);

    return {
      success: false,
      orderId: payment.orderId,
      message:
        verification.message ||
        "Demo payment failed.",
    };
  }

  const updatedPayment =
    await markPaymentAsPaid(
      payment.id,
      verification.referenceId ||
        `TEST-TXN-${Date.now()}`
    );

  if (!updatedPayment) {
    return {
      success: false,
      orderId: payment.orderId,
      message: "Payment could not be updated.",
    };
  }

  return {
    success: true,
    orderId: payment.orderId,
    referenceId: updatedPayment.transactionId,
    alreadyVerified: false,
  };
}