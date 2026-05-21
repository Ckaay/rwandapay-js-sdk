import { RwandaPayClient } from '../client';
import { WithdrawalRequest, PaymentResponse, ApiResponse } from '../types';

export class WithdrawalResource {
    constructor(private client: RwandaPayClient) {}

    /**
     * Create a withdrawal request
     */
    async create(params: WithdrawalRequest): Promise<ApiResponse<PaymentResponse>> {
        if (!params.amount) {
            throw new Error('Amount is required');
        }
        if (!params.phone) {
            throw new Error('Phone number is required');
        }
        if (!params.network) {
            throw new Error('Network is required');
        }
        if (params.amount < 10000) {
            throw new Error('Minimum withdrawal amount is 10,000 RWF');
        }
        if (params.amount > 1000000) {
            throw new Error('Maximum withdrawal amount is 1,000,000 RWF');
        }
        if (!['MTN', 'Airtel'].includes(params.network)) {
            throw new Error('Network must be MTN or Airtel');
        }

        return this.client.post('withdrawals', params);
    }

    /**
     * Get withdrawal status
     */
    async getStatus(reference: string): Promise<ApiResponse<PaymentResponse>> {
        if (!reference) {
            throw new Error('Withdrawal reference is required');
        }
        return this.client.get(`withdrawals/${reference}`);
    }
}