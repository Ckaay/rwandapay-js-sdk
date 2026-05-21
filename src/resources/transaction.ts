import { RwandaPayClient } from '../client';
import { Transaction, PaginatedResponse, ApiResponse } from '../types';

export class TransactionResource {
    constructor(private client: RwandaPayClient) {}

    /**
     * List all transactions
     */
    async list(page: number = 1, limit: number = 20, filters?: {
        status?: string;
        from_date?: string;
        to_date?: string;
        type?: string;
    }): Promise<ApiResponse<PaginatedResponse<Transaction>>> {
        const params: any = { page, limit, ...filters };
        return this.client.get('transactions', params);
    }

    /**
     * Get transaction by reference
     */
    async find(reference: string): Promise<ApiResponse<Transaction>> {
        if (!reference) {
            throw new Error('Transaction reference is required');
        }
        return this.client.get(`transactions/${reference}`);
    }

    /**
     * Get customer transactions
     */
    async getCustomerTransactions(customerId: number, page: number = 1, limit: number = 20): Promise<ApiResponse<PaginatedResponse<Transaction>>> {
        if (!customerId) {
            throw new Error('Customer ID is required');
        }
        return this.client.get(`customers/${customerId}/transactions`, { page, limit });
    }
}