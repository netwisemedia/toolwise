# E-Commerce Marketing Automation Scripts (2026)

A collection of lightweight, open-source boilerplate scripts for triggering operational marketing flows without relying on expensive SaaS infrastructure.

## Available Modules

### 1. The Welcome Trigger
A stateless webhook catcher designed to integrate with standard Shopify/WooCommerce payloads. Instead of paying a premium ESP, this routes your new customer data directly into a free Node.js relayer.
- **Reference Architecture:** For standard WP deployments, see the guide on utilizing [free smtp server for wordpress](https://toolwise.co/free-smtp-server-for-wordpress).
- **Strategy:** If you are unsure of the logic tree, review the top [tools to set up welcome email series](https://toolwise.co/set-up-welcome-email) for flow inspiration.

### 2. Cart Abandonment Recovery
Bypasses the 24-hour native platform locks. Listens for the `cart_abandoned` event and immediately drops the payload into an n8n queue.
- **Implementation Guide:** You can [automate abandoned cart emails free](https://toolwise.co/automate-abandoned-cart-free) using this exact JSON layout.

---

## 🚀 Installation & Usage
Clone the repository and inject your SMTP credentials into the `.env.example` file. 

*Maintained by the opensource community (2026).*
