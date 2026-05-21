export interface ApiConfig {
    apiKey: string;
    sandbox?: boolean;
    timeout?: number;
}

export interface ApiResponse<T = any> {
    status: 'success' | 'error';
    message?: string;
    data: T;
}

export interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    metadata?: Record<string, any>;
    created_at: string;
    updated_at: string;
}

export interface Transaction {
    id: number;
    reference: string;
    amount: number;
    fee: number;
    net_amount: number;
    currency: string;
    status: 'pending' | 'processing' | 'successful' | 'failed';
    type: 'payment' | 'refund' | 'withdrawal';
    payment_method: string;
    customer_name?: string;
    customer_email?: string;
    customer_phone?: string;
    created_at: string;
    updated_at: string;
    completed_at?: string;
}

export interface CheckoutSession {
    session_id: string;
    reference: string;
    payment_url: string;
    amount: number;
    currency: string;
    expires_at: string;
    customer: {
        name: string;
        email: string;
        phone: string;
    };
    status: 'pending' | 'paid' | 'expired' | 'failed';
}

export interface PaymentRequest {
    amount: number;
    phone: string;
    network: 'MTN' | 'Airtel';
    reference?: string;
    metadata?: Record<string, any>;
}

export interface PaymentResponse {
    reference: string;
    amount: number;
    status: string;
    fee?: number;
    net_amount?: number;
    payment_url?: string;
}

export interface CheckoutRequest {
    amount: number;
    tx_ref: string;
    customer: {
        name: string;
        email: string;
        phone: string;
    };
    currency?: string;
    redirect_url?: string;
    webhook_url?: string;
    description?: string;
    meta?: Record<string, any>;
}

export interface WithdrawalRequest {
    amount: number;
    phone: string;
    network: 'MTN' | 'Airtel';
    reference?: string;
}

export interface WebhookPayload {
    event: 'payment.pending' | 'payment.successful' | 'payment.failed' | 'payment.refunded';
    data: {
        reference: string;
        amount: number;
        currency: string;
        status: string;
        customer: {
            name: string;
            phone: string;
            email?: string;
        };
        paid_at?: string;
        fee?: number;
        net_amount?: number;
        metadata?: Record<string, any>;
    };
    timestamp: string;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    total_pages: number;
}