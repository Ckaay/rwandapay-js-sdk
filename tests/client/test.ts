import { RwandaPay } from '../src';

describe('RwandaPay SDK', () => {
    let client: RwandaPay;

    beforeEach(() => {
        client = new RwandaPay({
            apiKey: 'sk_test_dummy_key',
            sandbox: true
        });
    });

    test('should initialize correctly', () => {
        expect(client).toBeDefined();
        expect(client.checkout).toBeDefined();
        expect(client.payments).toBeDefined();
        expect(client.transactions).toBeDefined();
        expect(client.customers).toBeDefined();
        expect(client.withdrawals).toBeDefined();
    });

    test('checkout initialize validation', async () => {
        await expect(client.checkout.initialize({} as any)).rejects.toThrow('Amount is required');
    });

    test('payment collect validation', async () => {
        await expect(client.payments.collect({} as any)).rejects.toThrow('Amount is required');
    });
});