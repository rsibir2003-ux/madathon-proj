# AquaInsight: Architectural & Data Flow

This document details the end-to-end flow of data and user interaction within the AquaInsight platform. It follows the journey from raw data ingestion to the generation of AI-powered intelligence.

---

## The Core Principle: Data to Intelligence

The fundamental flow of AquaInsight can be summarized in four key stages:

1.  **INGEST:** Acquiring raw data from diverse, fragmented sources.
2.  **UNIFY:** Standardizing and storing this data in a centralized, analysis-ready repository.
3.  **ANALYZE:** Applying AI and machine learning models to uncover hidden patterns, correlations, and predictions.
4.  **DELIVER:** Presenting these insights to users through an interactive, intuitive interface.

---

## Detailed Step-by-Step Flow

### **Step 1: Data Ingestion (The Conduits)**

A user, typically a marine researcher or data manager, begins by introducing new data into the platform.

*   **User Action:** The user navigates to the **Data Management** page (`/data-management`). Here, they are presented with an advanced file dropzone. They can drag-and-drop or browse for CSV or XLSX files containing various types of marine data (e.g., oceanographic measurements, fish catch logs, eDNA sample results).

*   **Technical Flow:**
    1.  **Frontend (React/Next.js):** The `FileIngestionDashboard` component (`@/components/data-management/file-ingestion-dashboard.tsx`) captures the file using `react-dropzone`.
    2.  **File Parsing:** The component uses the `papaparse` (for CSV) and `xlsx` (for Excel) libraries to parse the file content directly in the browser. This provides immediate structural validation.
    3.  **API Call:** The parsed data, now in JSON format, is sent to a Next.js API Route handler at `/api/ingest`.
    4.  **Backend (MongoDB):** The API route connects to the **MongoDB Atlas** database. It adds an `ingestedAt` timestamp to each record and inserts the new data into a master collection named `ocean_data`. This centralized collection acts as our unified data lake.
    5.  **AI Standardization (Genkit):** *[Future Implementation]* The API route triggers the `standardize-diverse-data-sets` Genkit flow. The AI analyzes the schema of the incoming data, compares it to the master schema, and intelligently maps disparate column names (e.g., "temp," "SST," "temperature_c") to a single, unified field (`temperature_c`). It produces a report on the standardization process.

### **Step 2: Interactive Data Exploration (The Dashboard)**

Once data is ingested, it becomes immediately available for exploration across the platform.

*   **User Action:** A user navigates to the main **Dashboard** (`/dashboard`). They can select from various monitoring sites on an interactive map (`Leaflet`). When a site is selected, the associated oceanographic data is displayed in a series of charts (`Recharts`).

*   **Technical Flow:**
    1.  **Frontend (React/Next.js):** The Dashboard page (`@/app/dashboard/page.tsx`) fetches the pre-aggregated `oceanHealthDataBySite` from `@/lib/data.ts`. In a production scenario, this would be a live query to the MongoDB `ocean_data` collection, filtered by `siteId`.
    2.  **Component Interaction:** The `MiniMap` component updates the parent component's state with the selected `siteId`. This triggers a re-render of the `SiteDataChart`, which displays the time-series data for the chosen location and metric (e.g., Temperature, Salinity).

### **Step 3: AI-Powered Analysis (The Brain)**

This is where AquaInsight's core innovation lies. Users can leverage AI to perform complex analyses that were previously manual and time-consuming.

*   **User Action (Correlation):** A scientist navigates to the **Correlation Analysis** page (`/analysis`). Instead of writing complex database queries, they describe their datasets in natural language in four text boxes (Ocean Parameters, Biodiversity, etc.). They click "Run AI Correlation Analysis."

*   **Technical Flow (Correlation):**
    1.  **Frontend (React Hook Form):** The `AnalysisForm` component (`@/components/analysis/analysis-form.tsx`) captures the user's natural language descriptions.
    2.  **Server Action:** The form data is passed to a Next.js Server Action (`handleAnalysis` in `@/app/actions.ts`).
    3.  **Genkit Flow:** The Server Action invokes the `enableCrossDisciplinaryAnalysis` Genkit flow (`@/ai/flows/enable-cross-disciplinary-analysis.ts`).
    4.  **Gemini LLM:** The flow sends the user's descriptions to the **Google Gemini** model with a specialized prompt, asking it to act as an expert marine data scientist. The model's task is to identify correlations, infer causal drivers, and project future ecosystem impacts.
    5.  **Structured Output:** The AI returns a structured JSON object containing `keyCorrelations`, `potentialDrivers`, `projectedImpact`, and a `confidenceScore`.
    6.  **Display Results:** The result is passed back to the `AnalysisForm` component and displayed in a formatted, easy-to-read report card.

*   **User Action (AI Co-Pilot):** While viewing a chart on the Dashboard, the user wants a quick summary. They open the **AI Co-Pilot** and click "Explain Ocean Health Chart."

*   **Technical Flow (Co-Pilot):**
    1.  **Frontend:** The `AiCopilot` component (`@/components/layout/ai-copilot.tsx`) gathers the chart's title and its underlying JSON data.
    2.  **Server Action:** It calls the `handleChartExplanation` Server Action.
    3.  **Genkit Flow:** This action invokes the `getChartExplanation` flow, which sends the chart data to Gemini.
    4.  **AI Explanation:** The AI model analyzes the data and returns a concise, natural language summary of the key trends and anomalies. This explanation is then displayed directly in the Co-Pilot panel.

### **Step 4: Real-Time Decision Support (The Actionable Interface)**

AquaInsight provides real-time intelligence during live events.

*   **User Action:** An operator on the **Real-Time Monitoring** page (`/monitoring`) sees a vessel flagged with a "Warning" status on the interactive map. They click the vessel and then "Analyze with AI."

*   **Technical Flow:**
    1.  **Frontend (Leaflet/React):** The `InteractiveMap` component (`@/components/monitoring/interactive-map.tsx`) captures the event details for the selected vessel.
    2.  **Server Action:** It calls the `handleRealTimeDecision` Server Action.
    3.  **Genkit Flow:** The action invokes the `supportRealTimeDecisions` flow, providing it with the event context (e.g., vessel speed, location, alert status).
    4.  **AI Recommendation:** The Gemini model, prompted to act as a fisheries manager, analyzes the situation and provides a clear recommendation (e.g., "Dispatch patrol vessel for inspection") and a detailed rationale.
    5.  **Display Dialog:** The recommendation and rationale are displayed in a dialog box, providing the operator with immediate, actionable intelligence.

---

This entire workflow transforms the platform from a simple data repository into a cognitive partner for marine research and management, demonstrating the power of a vertically integrated, AI-native architecture.