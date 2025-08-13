# Unalana - Loyalty Points Web Application

Unalana is a single, intuitive mobile application where users can collect points from a network of local businesses—from morning coffee shops to neighborhood hair salons—and redeem them for tangible discounts. The platform's cornerstone is its accessibility; by leveraging modern, password-free authentication via WhatsApp, we eliminate a significant barrier to entry for a broad demographic. This creates a frictionless ecosystem where value flows freely between loyal customers and the businesses they love.

## Features

- **Password-free Authentication**: Secure login via WhatsApp verification
- **Material Design 3**: Modern, clean UI following Material 3 design principles
- **Responsive Layout**: Optimized for mobile and desktop experiences
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Cloudflare Integration**: Deployed on Cloudflare's edge network

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **UI Framework**: Material UI v7
- **State Management**: Zustand
- **Routing**: React Router v7
- **Styling**: Emotion
- **Build Tool**: Vite
- **Deployment**: Cloudflare Workers

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/leolicona/unalana-webapp.git
cd unalana-webapp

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
```

## Architecture

The application follows a clean architecture approach with:

- **Separation of Concerns**: Business logic in hooks, UI in components
- **Component Composition**: Building complex UIs from simple components
- **Custom Hooks**: Encapsulating business logic and state management
- **Material Design**: Following Material 3 design principles

## Deployment

The application is deployed on Cloudflare Workers using Wrangler:

```bash
npm run deploy
```

## License

This project is proprietary and confidential.

## Contact

Leo Licona - [GitHub](https://github.com/leolicona)
