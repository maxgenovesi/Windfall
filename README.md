# Windfall

Automatic cash from the card benefits you already paid for.

## Project Structure

```
windfall/
├── client/              # Next.js + React + TypeScript frontend
├── server/              # Node.js + TypeScript backend API (Fastify)
├── python-services/     # Python ML/AI services (OCR, NLP, rules engine)
└── shared/              # Shared TypeScript types and utilities
```

## Overview

Windfall is a B2C SaaS that automatically files and manages credit card benefit claims end-to-end. Users connect their email once, and Windfall handles:

- Trip & baggage delay reimbursements
- Purchase protection claims
- Phone protection claims
- Extended warranty claims

### Core Features

1. **One-time Email Connection** - Secure Gmail/Outlook integration
2. **Card Detection** - BIN-to-issuer mapping for benefit plan identification
3. **Event Capture** - User prompts or automatic inbox detection
4. **Rules Engine** - Deterministic eligibility checking
5. **Evidence Assembly** - Automated document collection
6. **Form Filling & Submission** - E-signature and submission to correct administrators
7. **End-to-End Tracking** - Status monitoring and payout confirmation

### Pricing

- $19.99/year per user
- 2% processing fee on cash reimbursements (user keeps 98%)

## Getting Started

### Client (Next.js)

```bash
cd client
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Server (Node.js + TypeScript)

```bash
cd server
npm install
npm run dev
```

### Python Services

```bash
cd python-services
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, CSS Modules (design tokens in `client/app/globals.css`)
- **Backend**: Node.js, TypeScript, Fastify
- **ML/AI Services**: Python (FastAPI, PyTorch/TensorFlow for OCR/NLP)
- **Database**: PostgreSQL (via Prisma)
- **Cache**: Redis
- **Authentication**: OAuth 2.0 (Gmail/Outlook)
- **Storage**: AWS S3 or similar for documents

## Development Roadmap

- [ ] Email OAuth integration
- [ ] BIN database and card detection
- [ ] Rules engine implementation
- [ ] OCR/NLP document processing
- [ ] Benefit administrator API integrations
- [ ] User dashboard and claim tracking
- [ ] Payment processing integration

## License

Proprietary - All rights reserved
