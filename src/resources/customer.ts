import { RwandaPayClient } from '../client';
import { Customer, PaginatedResponse, ApiResponse } from '../types';

export interface CreateCustomerData {
    name: string;
    email: string;
    phone: string;
    metadata?: Record<string, any>;
}

export class CustomerResource {
    constructor(private client: RwandaPayClient) {}

    /**
     * Create a new customer
     */
    async create(data: CreateCustomerData): Promise<ApiResponse<Customer>> {
        if (!data.name) {
            throw new Error('Customer name is required');
        }
        if (!data.email) {
            throw new Error('Customer email is required');
        }
        if (!data.phone) {
            throw new Error('Customer phone is required');
        }
        return this.client.post('customers', data);
    }

    /**
     * Get customer by ID
     */
    async get(id: number): Promise<ApiResponse<Customer>> {
        if (!id) {
            throw new Error('Customer ID is required');
        }
        return this.client.get(`customers/${id}`);
    }

    /**
     * List all customers
     */
    async list(page: number = 1, limit: number = 20): Promise<ApiResponse<PaginatedResponse<Customer>>> {
        return this.client.get('customers', { page, limit });
    }

    /**
     * Update customer
     */
    async update(id: number, data: Partial<CreateCustomerData>): Promise<ApiResponse<Customer>> {
        if (!id) {
            throw new Error('Customer ID is required');
        }
        return this.client.put(`customers/${id}`, data);
    }

    /**
     * Delete customer
     */
    async delete(id: number): Promise<ApiResponse<{ deleted: boolean }>> {
        if (!id) {
            throw new Error('Customer ID is required');
        }
        return this.client.delete(`customers/${id}`);
    }
}