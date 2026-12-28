# Trade-Nest

## Run locally (Node 22+, MongoDB or Atlas)
    cd Server
    npm install
    cp .env.example .env        # fill MONGO_URI, JWT_SECRET, Razorpay test keys
    npm run seed                # adds the 6 starter courses
    npm run create-user -- "Admin" admin@example.com StrongPass123 --admin
    npm run dev

    # second terminal
    cd Client
    npm install
    npm run dev                 # http://localhost:5173

## Razorpay
- Keys: Razorpay Dashboard (Test mode) > API Keys. Never put the secret in Client.
- Webhook (after deploy): https://YOUR-DOMAIN/api/payments/webhook
  Events: payment.captured, payment.failed, order.paid, refund.processed.
  Put the same secret in RAZORPAY_WEBHOOK_SECRET.

## Production
    cd Client && npm run build
    cd ../Server && NODE_ENV=production npm start   # serves API and website; needs HTTPS
Behind a proxy (Render, Nginx) add `app.set("trust proxy", 1)` in app.js so rate limits work per visitor.
