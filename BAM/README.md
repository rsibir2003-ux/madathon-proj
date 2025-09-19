# AquaInsight: AI-Powered Oceanographic Data Platform

This is a [Next.js](https://nextjs.org/) project bootstrapped for [Firebase Studio](https://firebase.google.com/studio). It provides a comprehensive platform for ingesting, visualizing, and analyzing diverse oceanographic, fisheries, and molecular biodiversity data using AI.

## Getting Started

To run this project locally, you will need to set up your environment and run the development servers for both the frontend application and the AI services.

### 1. Prerequisites

*   Node.js (v18 or later recommended)
*   npm or yarn

### 2. Environment Setup

The application requires several environment variables to connect to external services. Create a file named `.env` in the root directory of this project (`BAM/.env`) and add the following keys:

```
# Required for Google AI (Genkit)
# Get your key from Google AI Studio: https://aistudio.google.com/app/apikey
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

# Required for the Live Vessel Monitoring page
# This is a proxy key for a public VesselFinder feed. You can use the one below.
VESSEL_FINDER_API_KEY="PROXY_8a2d7f8d6c7b94921b066023b6b1509a"

# Required for the Data Ingestion feature
# Get your connection string from MongoDB Atlas: https://www.mongodb.com/cloud/atlas
MONGODB_URI="YOUR_MONGODB_CONNECTION_STRING"
```

**Note:** If you do not provide the `MONGODB_URI` or `VESSEL_FINDER_API_KEY`, the corresponding pages will gracefully fall back to using simulated data, but for the full experience, these keys are recommended. The `GEMINI_API_KEY` is required for all AI features.

### 3. Install Dependencies

Open your terminal in the project root (`BAM/`) and run the following command to install the necessary packages:

```bash
npm install
```

### 4. Running the Development Servers

This project requires two separate terminal sessions to run concurrently: one for the Next.js frontend and one for the Genkit AI services.

**Terminal 1: Start the Next.js Frontend**

This command starts the main application on `http://localhost:9002`.

```bash
npm run dev
```

**Terminal 2: Start the Genkit AI Services**

This command starts the Genkit development server, which makes all the AI flows available to the application.

```bash
npm run genkit:watch
```

Once both servers are running, you can access the application by navigating to **[http://localhost:9002](http://localhost:9002)** in your web browser.
