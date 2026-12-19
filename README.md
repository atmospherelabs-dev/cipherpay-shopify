# CipherPay for Shopify

Accept shielded Zcash (ZEC) payments on your Shopify store. Non-custodial, private, instant detection.

Powered by [CipherPay](https://cipherpay.app).

## How It Works

```
Customer checkout → selects "Pay with Zcash (ZEC)" (manual payment method) →
→ Shopify creates the order (pending) →
→ CipherPay Checkout block on the Thank You page creates a CipherPay invoice →
→ Customer clicks "Pay with CipherPay" and pays with shielded ZEC →
→ CipherPay confirms → webhook → Shopify order marked as paid
```

Funds go directly to the merchant's Zcash wallet. CipherPay never holds funds.

## Merchant Setup

CipherPay is **not listed on the Shopify App Store** and there is no one-click
install. Each store uses its **own private (custom-distribution) Shopify app**,
which the CipherPay dashboard connects and deploys the checkout block to.

Follow the full guide: **https://www.cipherpay.app/en/docs/shopify**

In short:

1. In the Shopify Dev Dashboard, create an app for your store (redirect URL
   `https://connect.cipherpay.app/api/auth/callback`, scopes
   `read_orders,write_orders`), and create a service account with App
   development access.
2. In the Partner Dashboard, open the app → **API access requests** →
   **Allow network access** for checkout UI extensions. Without it, Shopify
   never releases the checkout block.
3. In the CipherPay dashboard → **Settings → Integrations → Shopify**, enter the
   store domain, Client ID, Client Secret and service account token. CipherPay
   creates a restricted API key, sets the webhook and deploys the checkout block.
4. In Shopify, choose **Custom distribution** for your store and open the install
   link. You land on the CipherPay settings page, already configured.
5. Add a manual payment method named exactly `Pay with Zcash (ZEC)`.
6. In **Settings → Checkout → Customize**, add the **CipherPay Checkout** block to
   the Thank you page, then place a test order.

The store-domain form at `https://connect.cipherpay.app` only reinstalls the
original shared CipherPay app for stores that already use it. New stores should
follow the steps above.

## Development

```bash
# Clone
git clone git@github.com:atmospherelabs-dev/cipherpay-shopify.git
cd cipherpay-shopify

# Install
npm install

# Configure
cp .env.example .env
# Fill in your Shopify Partner app credentials

# Run
npm run dev
```

For local development, use [ngrok](https://ngrok.com) to expose your dev server:

```bash
ngrok http 3002
```

Then set `HOST` in `.env` to your ngrok URL and update your Shopify app's redirect URLs accordingly.

## Architecture

```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│  Shopify Store   │────▶│  This App        │────▶│  CipherPay API   │
│  (merchant)      │     │  (bridge)        │     │  (payment)       │
└──────────────────┘     └──────────────────┘     └──────────────────┘
                               │                        │
                         ┌─────┴─────┐            ┌─────┴─────┐
                         │  Upstash  │            │  Scanner  │
                         │  Redis    │            │  (Zcash)  │
                         └───────────┘            └───────────┘
```

- **Shopify OAuth** — secure app installation
- **Payment sessions** — tracks invoice ↔ order mapping
- **HMAC verification** — validates both Shopify and CipherPay webhooks
- **Upstash Redis** — shop, session and merchant app credential storage (app secrets encrypted with `SHOPIFY_CREDENTIALS_KEY`)
- **Deploy worker** — deploys the checkout block to each merchant-owned app through QStash jobs

## Environment Variables

| Variable | Description |
|----------|-------------|
| `SHOPIFY_API_KEY` | Client ID of the original shared app (legacy installs) |
| `SHOPIFY_API_SECRET` | Client secret of the original shared app |
| `SHOPIFY_CREDENTIALS_KEY` | Encrypts merchant-owned app secrets |
| `SHOPIFY_SETUP_ADMIN_TOKEN` | Protects the internal app-registration endpoints |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Storage |
| `SHOPIFY_SCOPES` | API permissions (default: `read_orders,write_orders`) |
| `HOST` | Your app's public URL |
| `CIPHERPAY_API_URL` | Default CipherPay API URL |

## Related

- **[CipherPay](https://cipherpay.app)** — Zcash payment gateway
- **[CipherPay API](https://github.com/atmospherelabs-dev/cipherpay-api)** — Rust backend
- **[CipherPay Web](https://github.com/atmospherelabs-dev/cipherpay-web)** — Dashboard & checkout frontend
- **[CipherScan](https://cipherscan.app)** — Zcash blockchain explorer
- **[Zipher](https://zipher.to)** — Zcash wallet (mobile, desktop & CLI)

## License

MIT
