const { RwandaPay } = require('../../dist');

async function main() {
    // Initialize SDK
    const rwandapay = new RwandaPay({
        apiKey: 'sk_test_your_api_key',
        sandbox: true
    });

    try {
        // 1. Get Balance
        console.log('=== Getting Balance ===');
        const balance = await rwandapay.getBalance();
        console.log(`Balance: ${balance.data.balance} RWF\n`);

        // 2. Create Checkout (Hosted Payment Page)
        console.log('=== Creating Checkout ===');
        const checkout = await rwandapay.checkout.initialize({
            amount: 5000,
            tx_ref: `ORDER-${Date.now()}`,
            customer: {
                name: 'John Doe',
                email: 'john@example.com',
                phone: '0788123456'
            },
            redirect_url: 'https://yourdomain.com/success'
        });
        console.log(`Payment URL: ${checkout.data.payment_url}\n`);

        // 3. Direct Payment
        console.log('=== Processing Direct Payment ===');
        const payment = await rwandapay.payments.collect({
            amount: 1000,
            phone: '0788123456',
            network: 'MTN',
            reference: `PAY-${Date.now()}`
        });
        console.log(`Payment Reference: ${payment.data.reference}`);
        console.log(`Status: ${payment.data.status}\n`);

        // 4. List Transactions
        console.log('=== Listing Transactions ===');
        const transactions = await rwandapay.transactions.list(1, 10);
        console.log(`Total Transactions: ${transactions.data.total}`);
        transactions.data.items.forEach(tx => {
            console.log(`  - ${tx.reference}: ${tx.amount} RWF (${tx.status})`);
        });

    } catch (error) {
        console.error('Error:', error.message);
    }
}

main();