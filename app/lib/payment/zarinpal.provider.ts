import { TestPaymentProvider } from "./test-payment.provider";

/**
 * Compatibility class.
 *
 * This project runs in demo mode.
 * No real ZarinPal requests are performed.
 */
export class ZarinPalProvider extends TestPaymentProvider {}