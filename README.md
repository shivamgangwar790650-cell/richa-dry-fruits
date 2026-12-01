# Richa Dry Fruits — Premium E-commerce Frontend

A responsive React + Vite storefront concept for **Richa Dry Fruits**.

## Included
- Premium luxury-inspired brand styling (forest green, warm ivory and muted gold)
- Responsive navigation and mobile menu
- Homepage, collection/shop page, product details, cart, wholesale enquiry, contact and about pages
- Product search, category filtering and price sorting
- Add-to-cart, quantity updates, remove-from-cart and wishlist interactions (client-side state)
- Responsive layout for mobile, tablet and desktop

## Requirements
- Node.js 20.19+ or 22.12+ recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Important before production
This is a frontend prototype, not a production-ready commerce backend. It does not yet include:
- Database persistence or customer accounts
- Admin dashboard or inventory management
- Real checkout, Razorpay/UPI/COD payment processing
- Server-side order creation, GST invoice generation or order tracking
- Email/WhatsApp delivery, CRM integration or real form submission
- Verified product prices, stock, ingredients, allergen statements, FSSAI details or business contact details

Replace demo product data and placeholder contact information in `src/data.js` and `src/App.jsx`. Product photos load from Unsplash and require an internet connection. Use licensed product photography for commercial launch.

## Brand direction
- Brand: Richa Dry Fruits
- Tagline: Nature's Finest Selection
- Forest green: #183B2B
- Warm ivory: #F8F5EE
- Muted gold: #C5A36A
- Heading typeface: Playfair Display
- Body typeface: DM Sans


## Customer & Admin Authentication (MongoDB + JWT)

### Requirements
- Node.js 20.19+ or 22.12+
- MongoDB local installation OR a MongoDB Atlas database

### 1. Configure environment
In the project root, copy `.env.example` to `.env` and set a MongoDB connection string and a long random `JWT_SECRET`. Set a unique admin email and a strong admin password (minimum 12 characters). Never commit `.env` to Git.

PowerShell:
```powershell
Copy-Item .env.example .env
notepad .env
```

### 2. Install packages
```powershell
npm install
```

### 3. Create the first administrator
```powershell
npm run seed:admin
```
This creates/updates the one admin account specified in `.env`. Public registration always creates a normal customer; it cannot assign the admin role.

### 4. Start API and website
Open two terminals in the project root.
Terminal 1:
```powershell
npm run server
```
Terminal 2:
```powershell
npm run dev
```
Or use `npm run dev:full` to run both together.

### 5. Sign in
- Customer registration/login: `http://localhost:5173/login` (select Customer, then Create account)
- Admin login: `http://localhost:5173/login` (select Admin; use credentials configured in `.env`)
- Admin dashboard: `http://localhost:5173/admin` (protected; requires admin role)
- Customer account: `http://localhost:5173/account`
- API health check: `http://localhost:5000/api/health`

Passwords are hashed with bcrypt. API sessions use signed JWTs, admin routes are protected by role checks, and login attempts are rate-limited. The current product catalogue editor still stores its changes in the browser only; it is not yet connected to a MongoDB product collection. Orders, payments, password reset, email verification and production deployment still require their own integrations. Use HTTPS, secure deployment secrets, backups and a proper privacy policy before going live.
