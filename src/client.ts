import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { ApiConfig, ApiResponse } from './types';

export class RwandaPayClient {
    private client: AxiosInstance;
    private apiKey: string;
    private sandbox: boolean;

    constructor(config: ApiConfig) {
        this.apiKey = config.apiKey;
        this.sandbox = config.sandbox ?? true;

        const baseURL = this.sandbox
            ? 'https://sandbox-api.rwandapay.rw/api/v1'
            : 'https://api.rwandapay.rw/api/v1';

        this.client = axios.create({
            baseURL,
            timeout: config.timeout || 30000,
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'RwandaPay-JS-SDK/1.0.0'
            }
        });

        // Request interceptor
        this.client.interceptors.request.use(
            (config) => {
                if (config.method === 'post' && !config.headers?.['Idempotency-Key']) {
                    config.headers['Idempotency-Key'] = this.generateIdempotencyKey();
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response interceptor
        this.client.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response) {
                    const { status, data } = error.response;
                    const message = data.message || data.error || `HTTP ${status}: Request failed`;
                    const customError: any = new Error(message);
                    customError.status = status;
                    customError.response = data;
                    throw customError;
                }
                throw error;
            }
        );
    }

    generateIdempotencyKey(): string {
        return `${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    }

    async get<T = any>(endpoint: string, params?: any): Promise<ApiResponse<T>> {
        const response = await this.client.get(endpoint, { params });
        return response.data;
    }

    async post<T = any>(endpoint: string, data?: any, additionalHeaders?: Record<string, string>): Promise<ApiResponse<T>> {
        const config: AxiosRequestConfig = {};
        if (additionalHeaders) {
            config.headers = additionalHeaders;
        }
        const response = await this.client.post(endpoint, data, config);
        return response.data;
    }

    async put<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
        const response = await this.client.put(endpoint, data);
        return response.data;
    }

    async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
        const response = await this.client.delete(endpoint);
        return response.data;
    }
}