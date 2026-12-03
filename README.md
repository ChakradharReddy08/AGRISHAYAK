# AGRISAHAYAK

AGRISAHAYAK is a capstone web application prototype connecting farmers directly with customers. It combines a local produce marketplace with order management, wholesale crop auctions, location features, and an AI Crop Doctor.

## Contents

- [Project overview](#project-overview)
- [Features](#features)
- [Technology and integrations](#technology-and-integrations)
- [Project structure](#project-structure)
- [Requirements and local setup](#requirements-and-local-setup)
- [Configuration](#configuration)
- [Data and security limitations](#data-and-security-limitations)
- [Production deployment notes](#production-deployment-notes)

## Project overview

The application has three role-based areas:

- **Farmers** publish produce, manage stock, process orders, and review earnings.
- **Buyers** browse produce, place orders, track order status, and bid on wholesale lots.
- **Administrators** view marketplace totals and maps, manage farmer accounts, and review buyer accounts.

The interface supports Telugu, Tamil, Kannada, English, Hindi, Malayalam, Marathi, Gujarati, Bengali, and Punjabi. Browser speech recognition and speech synthesis are used where available; support depends on the browser and installed voices.

## Features

### Marketplace and orders

- Browse products by category and compare their price, stock, and farmer details.
- Add products to a cart and place orders using cash-on-delivery or the Razorpay demo flow.
- View order status and delivery information.
- Farmers can create listings with a price, quantity, category, location, and photo; they can update stock and manage orders.
- Seed listings are provided for trying the marketplace.

### Wholesale auctions

- Farmers can list bulk produce in a timed auction.
- Buyers can view active auctions and submit bids.
- The application marks an auction as sold to the highest bidder when its timer expires.

### Location and maps

- Use browser geolocation to set a buyer address or farmer location, subject to browser permission.
- View farmer, buyer, and order-location information on a Leaflet map.
- Reverse geocoding uses external location services and requires an internet connection.

### Accounts and sign-in

- Create farmer or buyer profiles and sign in with a phone number and password.
- Set up a time-based one-time password (TOTP) using a QR code and an authenticator app. This is not SMS OTP.
- Google sign-in is available when Firebase Authentication is configured for the web app.
- Account and role management tools are available in the administrator area.

### AI Crop Doctor

- Analyze a crop-leaf image with the ONNX model in `farm_direct_app/AI/best.onnx`.
- Match text questions and image predictions against the crop labels and agricultural knowledge data.
- Display disease, symptom, cause, precaution, treatment, and fertilizer information from the local knowledge base.
- Optionally request additional generated advice from Gemini when a key is configured in the browser.
- Crop Doctor responses can be read aloud; voice input is available in supported browsers.

AI-generated or dataset-based crop guidance can be incomplete or incorrect. Treat it as informational, verify recommendations with a qualified local agricultural adviser, and follow product labels and local regulations for any treatment.

## Technology and integrations

- **Frontend:** HTML, CSS, and vanilla JavaScript, served and built with Vite.
- **Local crop inference:** ONNX Runtime Web, `best.onnx`, and `best_names.json`.
- **Crop knowledge:** `agriculture_knowledge.csv`.
- **Maps and location:** Leaflet, browser geolocation, and external reverse-geocoding services.
- **Authentication:** browser-based phone/password and TOTP flows; optional Firebase Google sign-in.
- **Payments:** Razorpay Checkout or a configured Razorpay payment page.
- **Optional AI responses:** Google Gemini API.
- **Browser capabilities:** Web Speech API, camera/file input, and local storage.
- **UI libraries:** CDN-loaded Leaflet, Lucide, QRCode, Razorpay, Firebase, and ONNX Runtime assets.

An internet connection is needed for CDN assets and external services. Some browser APIs require a secure context such as `localhost` or HTTPS.

## Project structure

```text
.
├── README.md
├── .gitignore
└── farm_direct_app/
    ├── index.html                 # Application entry page
    ├── styles.css                 # Application styles
    ├── package.json               # Vite scripts and dependencies
    ├── vite.config.js             # Vite development middleware and proxies
    ├── assets/                    # Static application assets
    ├── AI/
    │   ├── best.onnx              # Crop disease inference model
    │   ├── best_names.json        # Model class names
    │   └── agriculture_knowledge.csv
    └── js/
        ├── app.js                 # Application logic and state
        ├── app-bundle.js          # Browser-loaded application script
        ├── initialData.js         # Initial application data
        ├── languages.js           # Language strings and translations
        └── local-ai.js            # ONNX inference and local crop knowledge
```

## Requirements and local setup

Install Node.js and npm, then run these commands from the repository root:

```powershell
cd farm_direct_app
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

### Available scripts

Run these from `farm_direct_app`:

```powershell
npm run dev      # Start the Vite development server
npm run build    # Create a production build in farm_direct_app/dist
npm run preview  # Preview the production build locally
```

## Configuration

### Google sign-in

Google sign-in uses Firebase Authentication. Enable the Google provider and authorize the app's local/deployed domains in the Firebase project associated with the web configuration.

### Gemini

Gemini is optional; the local crop model and knowledge lookup can run without it. The frontend reads a browser-local Gemini API key if one has been configured. Because a browser key is accessible to users and scripts running in the page, do not use a privileged key or commit a key to source control. For a deployed application, route Gemini requests through a secure backend.

### Razorpay

The Vite development server provides demo payment endpoints and can read `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_PAYMENT_PAGE_URL` from its environment. Keep secrets outside source control. The development middleware is not a production payment backend; see the limitations below.

## Data and security limitations

This repository is a **prototype**, not a production-ready marketplace:

- Marketplace accounts, products, carts, orders, and chat history are stored in the browser's `localStorage`; they are not synchronized between users or devices and may be cleared by the browser.
- The client-side phone/password and TOTP flows are for demonstration. They do not provide server-side identity verification or secure shared account storage.
- The Vite payment verification endpoint is development middleware and has demo fallback behavior. A user-interface confirmation is not proof that money was received.
- Gemini requests configured in the browser expose the configured key to the browser. Use a backend for real deployments.
- Do not enter real passwords, sensitive personal information, payment credentials, or service-account secrets into this prototype.

## Production deployment notes

`npm run build` creates static files in `farm_direct_app/dist`. Vite's `configureServer` middleware and development proxy routes are not included in that static build. A production deployment must provide secure backend endpoints for account persistence, payment order creation and verification, and any protected third-party API calls before enabling those features.
