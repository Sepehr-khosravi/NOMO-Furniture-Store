import type {
  PaymentProvider,
  PaymentRequestResult,
  PaymentVerifyResult,
} from "./payment.types";

export class TestPaymentProvider
  implements PaymentProvider
{
  async requestPayment(data: {
    amount: number;
    callbackUrl: string;
    description?: string;
  }): Promise<PaymentRequestResult> {
    const authority =
      `TEST-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 10)}`;

    return {
      authority,
      paymentUrl: `/payment/test/${authority}`,
    };
  }

  async verifyPayment(data: {
    authority: string;
    amount: number;
  }): Promise<PaymentVerifyResult> {
    if (
      !data.authority.startsWith("TEST-") ||
      !Number.isFinite(data.amount)
    ) {
      return {
        success: false,
        message: "Invalid test payment.",
      };
    }

    return {
      success: true,
      referenceId: `TEST-TXN-${Date.now()}`,
      message: "Test payment successful.",
    };
  }
}