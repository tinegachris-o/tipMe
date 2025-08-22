# TipMe

TipMe is a modern digital tipping platform that allows users to send and receive tips securely and seamlessly. It’s built for freelancers, service providers, and creators, making it easy to appreciate great work with instant, cashless, and transparent transactions.

## Features
- Secure user authentication with JWT
- Send and receive digital tips instantly
- Support for multiple payment methods (e.g., MPesa, cards)
- User-friendly interface for service providers and clients
- Transaction history and analytics

## Tech Stack
- **Frontend:** React (Vite)  
- **Backend:** Node.js, Express  
- **Database:** MongoDB  
- **Payments:** MPesa Daraja API, Card Payments  
- **Authentication:** JWT & Cookies

## Getting Started

### Prerequisites
- Node.js & npm installed
- MongoDB database
- GitHub repository

### Installation
```bash
# Clone the repository
git clone git@github.com:tinegachris-o/tipme.git

# Navigate into the project directory
cd tipme

# Install dependencies
npm install
PORT=5000
MONGO_URL=mongodb://localhost:27017/tipapp
JWT_SECRET=your_secret_key
NODE_ENV=development
CLIENT_URL=http://localhost:5173
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
MPESA_CONSUMER_KEY=your_mpesa_key
MPESA_CONSUMER_SECRET=your_mpesa_secret
