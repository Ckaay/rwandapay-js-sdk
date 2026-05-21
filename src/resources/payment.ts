import { RwandaPayClient } from '../client';
import { PaymentRequest, PaymentResponse, ApiResponse } from '../types';

export class PaymentResource {
    constructor(private client: RwandaPayClient) {}

    /**
     * Collect payment from customer (USSD prompt)
     */
    async collect(params: PaymentRequest): Promise<ApiResponse<PaymentResponse>> {
        if (!params.amount) {
            throw new Error('Amount is required');
        }
        if (!params.phone) {
            throw new Error('Phone number is required');
        }
        if (!params.network) {
            throw new Error('Network is required');
        }
        if (params.amount < 100) {
            throw new Error('Minimum amount is 100 RWF');
        }
        if (params.amount > 1000000) {
            throw new Error('Maximum amount is 1,000,000 RWF');
        }
        if (!['MTN', 'Airtel'].includes(params.network)) {
            throw new Error('Network must be MTN or Airtel');
        }

        return this.client.post('payments/collect', params);
    }

    /**
     * Get payment status
     */
    async getStatus(reference: string): Promise<ApiResponse<PaymentResponse>> {
        if (!reference) {
            throw new Error('Payment reference is required');
        }
        return this.client.get(`payments/${reference}`);
    }

    /**
     * Refund a payment
     */
    async refund(reference: string, amount?: number, reason?: string): Promise<ApiResponse<PaymentResponse>> {
        if (!reference) {
            throw new Error('Payment reference is required');
        }
        const data: any = {};
        if (amount) data.amount = amount;
        if (reason) data.reason = reason;
        return this.client.post(`payments/${reference}/refund`, data);
    }
}