# AquaInsight: AI-Powered Oceanographic Data Platform

This is a [Next.js](https://nextjs.org/) project bootstrapped for [Firebase Studio](https://firebase.google.com/studio). It provides a comprehensive platform for ingesting, visualizing, and analyzing diverse oceanographic, fisheries, and molecular biodiversity data using AI.

## Getting Started: Running the App Locally

To run this project on your local device, you will need to set up your environment and run two separate development servers: one for the frontend application and one for the AI services. Follow these steps.

### 1. Prerequisites

First, ensure you have the following software installed on your machine:
- **Node.js**: Version 18 or later is recommended.
- **npm**: This comes included with Node.js.

### 2. Set Up Your Environment Variables

The application requires API keys to connect to its external services. You will need to create a special file to store them.

**A. Create the Environment File**

In your terminal, navigate to the project's root directory (`BAM/`) and run the following command to create the environment file:

```bash
touch .env
```

**B. Add Your API Keys**

Open the newly created `.env` file in your code editor and paste the following content. You will need to replace the placeholder values with **your own personal keys**.

```
# Required for Google AI features (Genkit)
# Get your free API key from Google AI Studio: https://aistudio.google.com/app/apikey
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

# Required for the Live Vessel Monitoring page
# This is a proxy key for a public VesselFinder feed. You can use the one below for demonstration.
VESSEL_FINDER_API_KEY="PROXY_8a2d7f8d6c7b94921b066023b6b1509a"

# Required for the Data Ingestion feature. This is YOUR database.
# The application connects to a MongoDB database that you provide and control.
# Get your free connection string from MongoDB Atlas: https://www.mongodb.com/cloud/atlas
MONGODB_URI="YOUR_MONGODB_CONNECTION_STRING"
```

**Important Notes:**
- The `GEMINI_API_KEY` is **required** for all AI features to work.
- The `MONGODB_URI` connects to **your own database**. The application does not come with a pre-configured database; you provide your own, giving you full control over your data.
- If you do not provide `VESSEL_FINDER_API_KEY` or `MONGODB_URI`, the corresponding pages will gracefully use simulated data, but for the full experience, these keys are recommended.

### 3. Install Required Modules

Once your environment variables are set, you need to install all the necessary Node.js modules.

In your terminal (while in the `BAM/` directory), run this command:

```bash
npm install
```

This will download and install all the dependencies listed in the `package.json` file.

### 4. Run the Development Servers

This project requires **two separate terminal windows** to run concurrently.

**Terminal Window 1: Start the Next.js Frontend**

This command starts the main application. It will be accessible at `http://localhost:9002`.

```bash
npm run dev
```

**Terminal Window 2: Start the Genkit AI Services**

This command starts the Genkit server, which manages all the AI flows and makes them available to the application.

```bash
npm run genkit:watch
```

---

Once both servers are running without errors, you can open your web browser and navigate to **[http://localhost:9002](http://localhost:9002)** to see the application live.
