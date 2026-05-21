const express = require('express');
const { RwandaPay } = require('../../dist');

const app = express();
app.use(express.json());

// Initialize SDK
const rwandapay = new RwandaPay({
    apiKey: process.env.RWANDAPAY_API_KEY || 'sk_test_your_key',
    sandbox: true
});

// Create checkout endpoint
app.post('/api/create-payment', async (req, res) => {
    try {
        const { amount, customer } = req.body;
        
        const checkout = await rwandapay.checkout.initialize({
            amount,
            tx_ref: `ORDER-${Date.now()}`,
            customer,
            redirect_url: `${req.protocol}://${req.get('host')}/payment/success`,
            webhook_url: `${req.protocol}://${req.get('host')}/webhook/payment`
        });
        
        res.json({
            success: true,
            payment_url: checkout.data.payment_url
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// Payment success endpoint
app.get('/payment/success', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Payment Success</title>
            <style>
                body { font-family: Arial; text-align: center; padding: 50px; }
                .success { color: green; }
            </style>
        </head>
        <body>
            <h1 class="success">✅ Payment Successful!</h1>
            <p>Reference: ${req.query.reference || 'N/A'}</p>
            <a href="/">Go Home</a>
        </body>
        </html>
    `);
});

// Webhook endpoint
app.post('/webhook/payment', async (req, res) => {
    const signature = req.headers['x-webhook-signature'];
    const secret = process.env.WEBHOOK_SECRET || 'your_webhook_secret';
    
    // Verify webhook signature
    if (!RwandaPay.verifyWebhookSignature(JSON.stringify(req.body), signature, secret)) {
        return res.status(401).json({ error: 'Invalid signature' });
    }
    
    console.log('Webhook received:', req.body);
    
    // Process payment notification
    const { event, data } = req.body;
    
    if (event === 'payment.successful') {
        // Update order status in your database
        console.log(`Payment ${data.reference} completed successfully!`);
    }
    
    res.json({ received: true });
});

// Get balance endpoint
app.get('/api/balance', async (req, res) => {
    try {
        const balance = await rwandapay.getBalance();
        res.json({ success: true, balance: balance.data });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});