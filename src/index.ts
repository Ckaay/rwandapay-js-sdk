import { RwandaPayClient } from './client';
import { CheckoutResource } from './resources/checkout';
import { PaymentResource } from './resources/payment';
import { TransactionResource } from './resources/transaction';
import { CustomerResource } from './resources/customer';
import { WithdrawalResource } from './resources/withdrawal';
import { ApiConfig, ApiResponse } from './types';

/**
 * Main RwandaPay SDK class
 */
export class RwandaPay {
    private client: RwandaPayClient;
    private _checkout?: CheckoutResource;
    private _payments?: PaymentResource;
    private _transactions?: TransactionResource;
    private _customers?: CustomerResource;
    private _withdrawals?: WithdrawalResource;

    constructor(config: ApiConfig) {
        this.client = new RwandaPayClient(config);
    }

    /**
     * Checkout resource - Hosted payment pages
     */
    get checkout(): CheckoutResource {
        if (!this._checkout) {
            this._checkout = new CheckoutResource(this.client);
        }
        return this._checkout;
    }

    /**
     * Payments resource - Direct API payments
     */
    get payments(): PaymentResource {
        if (!this._payments) {
            this._payments = new PaymentResource(this.client);
        }
        return this._payments;
    }

    /**
     * Transactions resource
     */
    get transactions(): TransactionResource {
        if (!this._transactions) {
            this._transactions = new TransactionResource(this.client);
        }
        return this._transactions;
    }

    /**
     * Customers resource
     */
    get customers(): CustomerResource {
        if (!this._customers) {
            this._customers = new CustomerResource(this.client);
        }
        return this._customers;
    }

    /**
     * Withdrawals resource
     */
    get withdrawals(): WithdrawalResource {
        if (!this._withdrawals) {
            this._withdrawals = new WithdrawalResource(this.client);
        }
        return this._withdrawals;
    }

    /**
     * Get merchant balance
     */
    async getBalance(): Promise<ApiResponse> {
        return this.client.get('payments/balance');
    }

    /**
     * Verify webhook signature (Node.js only)
     */
    static verifyWebhookSignature(payload: string, signature: string, secret: string): boolean {
        try {
            const crypto = require('crypto');
            const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
            return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
        } catch (error) {
            return false;
        }
    }
}

// Export all types
export * from './types';
export { RwandaPayClient } from './client';
export { CheckoutResource } from './resources/checkout';
export { PaymentResource } from './resources/payment';
export { TransactionResource } from './resources/transaction';
export { CustomerResource } from './resources/customer';
export { WithdrawalResource } from './resources/withdrawal';

// Default export
export default RwandaPay;