require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const SMTP_RELAY_URL = process.env.SMTP_RELAY_URL; // Self-hosted or third party edge

// Abandoned Cart Trigger
app.post('/webhook/cart-abandoned', async (req, res) => {
    try {
        const { event, user, value, items } = req.body;

        if (event !== 'cart_abandoned') {
            return res.status(400).send('Invalid event trigger');
        }

        console.log(`[Log] Processing abandoned cart for User: ${user} | Value: $${value}`);

        // Logic routing to automation node (e.g. n8n)
        if (SMTP_RELAY_URL) {
            await axios.post(SMTP_RELAY_URL, {
                userId: user,
                dynamicData: { items, cartValue: value },
                flow: "abandoned_cart_recovery"
            });
        }

        res.status(200).send({ status: 'Processing triggered' });

    } catch (error) {
        console.error('Relay error:', error.message);
        res.status(500).send('Webhook relay failed');
    }
});

// Welcome Series Trigger
app.post('/webhook/welcome-series', async (req, res) => {
    const { user_email, name } = req.body;
    console.log(`[Log] Dispatching welcome sequence to ${user_email}`);
    res.status(200).send('Welcome sequence initiated');
});

app.listen(PORT, () => {
    console.log(`E-Comm Automation Node listening on port ${PORT}`);
    console.log(`Documentation available in README.md`);
});
