# AquaInsight: Architectural & Data Flow

This document details the end-to-end flow of data and user interaction within the AquaInsight platform. It follows the journey from raw data ingestion to the generation of AI-powered intelligence.

---

## The Core Principle: From Raw Data to Actionable Intelligence

The fundamental flow of AquaInsight can be summarized in four key stages:

1.  **INGEST:** Acquiring raw data from diverse, fragmented sources.
2.  **UNIFY:** Standardizing and storing this data in a centralized, analysis-ready repository.
3.  **ANALYZE:** Applying AI and machine learning models to uncover hidden patterns, correlations, and predictions.
4.  **DELIVER:** Presenting these insights to users through an interactive, intuitive interface.

---

## Detailed Step-by-Step Flow

Here’s how that process works in practice, following the path of a user analyzing their data:

### **Step 1: Data Ingestion (Getting Data In)**

1.  **User Action:** A researcher goes to the **Data Management** page and uploads a CSV or Excel file containing marine data (e.g., ocean temperature readings).
2.  **Frontend Processing:** The browser immediately parses the file using libraries like `papaparse` and `xlsx` to validate its structure.
3.  **Backend Storage:** The validated data, now in a standard JSON format, is sent to a secure server endpoint (`/api/ingest`). This endpoint adds an ingestion timestamp and inserts the data into the central **MongoDB** database, which acts as our unified "data lake".

### **Step 2: AI-Powered Analysis (The "Brain")**

This is where the user's request is turned into an AI task.

1.  **User Action:** A scientist navigates to the **Correlation Analysis** page, describes their datasets in natural language (e.g., "SST data from the last 30 days" and "Observed phytoplankton density"), and clicks "Run AI Correlation Analysis."
2.  **Secure Server Action:** The form doesn't send this data directly to the AI. Instead, it calls a secure **Next.js Server Action** (`handleAnalysis` in `src/app/actions.ts`).
3.  **Calling the AI Flow:** This server action then invokes the specialized `enableCrossDisciplinaryAnalysis` **Genkit flow** (located in `src/ai/flows/`). This acts as a secure bridge between the web application and the AI model.

### **Step 3: The Genkit AI Flow (Generating Insight)**

1.  **Prompting Gemini:** The Genkit flow takes the user's natural language descriptions and constructs a detailed prompt. It instructs the **Google Gemini** model to act as an expert marine data scientist. The prompt is highly specific about the task and the desired output format.
2.  **Structured Output:** The flow uses a Zod schema to enforce that the AI's response *must* be a structured JSON object containing fields like `keyCorrelations`, `potentialDrivers`, `projectedImpact`, and a `confidenceScore`. This ensures the data is predictable and easy for the UI to handle.
3.  **Receiving the Analysis:** Gemini processes the request and returns the structured JSON data back to the Genkit flow.

### **Step 4: Delivering the Results (Displaying the Insight)**

1.  **Returning Data to the UI:** The Genkit flow passes the structured JSON result back to the Server Action, which in turn returns it to the **AnalysisForm** component on the frontend.
2.  **Displaying the Report:** The React component updates its state with the new data, and the results are instantly rendered in the formatted AI Analysis Report card for the user to review.

This entire workflow—from a simple text input to a detailed, AI-generated report—is how AquaInsight transforms raw data into actionable intelligence. The use of Server Actions and Genkit provides a secure and scalable architecture for integrating powerful AI capabilities directly into the user experience.
