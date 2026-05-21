import { RwandaPayClient } from '../client';
import { CheckoutRequest, CheckoutSession, ApiResponse } from '../types';

export class CheckoutResource {
    constructor(private client: RwandaPayClient) {}

    /**
     * Initialize a hosted checkout session
     */
    async initialize(params: CheckoutRequest): Promise<ApiResponse<CheckoutSession>> {
        if (!params.amount) {
            throw new Error('Amount is required');
        }
        if (!params.tx_ref) {
            throw new Error('Transaction reference is required');
        }
        if (!params.customer?.name || !params.customer?.email || !params.customer?.phone) {
            throw new Error('Customer name, email, and phone are required');
        }
        if (params.amount < 100) {
            throw new Error('Minimum amount is 100 RWF');
        }
        if (params.amount > 1000000) {
            throw new Error('Maximum amount is 1,000,000 RWF');
        }

        const data = {
            ...params,
            currency: params.currency || 'RWF'
        };

        return this.client.post('checkout/initialize', data);
    }

    /**
     * Verify checkout session status
     */
    async verify(sessionId: string): Promise<ApiResponse<CheckoutSession>> {
        if (!sessionId) {
            throw new Error('Session ID is required');
        }
        return this.client.get(`checkout/${sessionId}/verify`);
    }

    /**
     * Get payment URL from session
     */
    async getPaymentUrl(sessionId: string): Promise<string | null> {
        try {
            const response = await this.verify(sessionId);
            return response.data.payment_url || null;
        } catch (error) {
            return null;
        }
    }
}