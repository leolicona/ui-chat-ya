# Chat Ya! - AI-Powered Multi-Tenant WhatsApp Platform

A multi-tenant, AI-powered serverless chat platform designed exclusively for WhatsApp. It enables any business to deploy its own customized and isolated AI agent to automate customer interactions, provide instant customer support, and manage appointments seamlessly.

This isn't just a chatbot; it's a scalable, serverless communication engine built for the modern enterprise. It is built on a high-performance serverless architecture, running on a global network of Cloudflare Workers for instant scalability and low latency. It uses Cloudflare Durable Objects to maintain the context of each WhatsApp conversation, ensuring stateful and accurate interactions. At its core, the platform leverages Google's Gemini AI with advanced function calling, enabling it to query its knowledge base using Cloudflare Vectorize for semantic search, and interact with external APIs to manage tasks like appointment scheduling. All data is securely stored in Cloudflare D1, a serverless SQLite database, which ensures complete data isolation for each business on the platform.

## Features

- **Multi-Tenant Architecture**: Complete data isolation for each business
- **AI-Powered Conversations**: Advanced Google Gemini AI with function calling
- **WhatsApp Integration**: Seamless integration with WhatsApp Business API
- **Serverless Architecture**: Zero infrastructure management with Cloudflare Workers
- **Stateful Interactions**: Cloudflare Durable Objects maintain conversation context
- **Semantic Search**: Cloudflare Vectorize for intelligent knowledge base queries
- **Appointment Management**: Built-in scheduling and calendar integration
- **Real-time Analytics**: Track customer interactions and agent performance

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **UI Framework**: Material UI v7
- **State Management**: Zustand
- **Routing**: React Router v7
- **Styling**: Emotion
- **Build Tool**: Vite
- **Backend**: Cloudflare Workers (Serverless)
- **Database**: Cloudflare D1 (Serverless SQLite)
- **AI Engine**: Google Gemini AI
- **Vector Storage**: Cloudflare Vectorize
- **Session Management**: Cloudflare Durable Objects
- **Deployment**: Cloudflare Workers

## Architecture

The platform follows a serverless-first architecture:

- **Edge Computing**: Global distribution with Cloudflare Workers
- **State Management**: Durable Objects for conversation persistence
- **Data Storage**: D1 for relational data with tenant isolation
- **AI Processing**: Gemini AI with advanced function calling
- **Vector Search**: Vectorize for semantic knowledge retrieval
- **Real-time Communication**: WebSocket support via Durable Objects

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Cloudflare account
- WhatsApp Business API credentials

### Installation

```bash
# Clone the repository
git clone https://github.com/leolicona/chat-ya-platform.git
cd chat-ya-platform

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run deploy` - Deploy to Cloudflare Workers
- `npm run lint` - Run ESLint

### Environment Setup

Create a `.env` file with:

```env
VITE_WHATSAPP_BUSINESS_PHONE=your_whatsapp_business_number
VITE_CLOUDFLARE_ACCOUNT_ID=your_account_id
VITE_CLOUDFLARE_API_TOKEN=your_api_token
```

## Project Structure

```
/src
  /assets        # Static assets like images
  /components    # Reusable UI components
    /core        # Base UI components
    /features    # Feature-specific components
    /layout      # Layout components
  /config        # Configuration files
  /hooks         # Custom React hooks
  /pages         # Page components
  /router        # Routing configuration
  /store         # Zustand state management
  /theme         # Material UI theming
/worker          # Cloudflare Worker code
```

## Deployment

The application is deployed on Cloudflare Workers using Wrangler:

```bash
# Login to Cloudflare
npx wrangler login

# Deploy the application
npm run deploy
```

## License

This project is proprietary and confidential.

## Contact

Leo Licona - [GitHub](https://github.com/leolicona)
