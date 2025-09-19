# AquaInsight API & AI Services Reference

This document provides a reference for the APIs and AI-powered server functions that underpin the AquaInsight platform.

## REST API Endpoints

These are standard HTTP endpoints that can be called from any client.

### 1. Data Ingestion API

- **Endpoint:** `POST /api/ingest`
- **Description:** Ingests structured data from a user-uploaded CSV file into the MongoDB database. The API automatically parses the CSV, adds an `ingestedAt` timestamp to each record, and performs a bulk insertion.
- **Request Body:**
    ```json
    {
      "fileContent": "column1,column2\nvalue1,value2\nvalue3,value4"
    }
    ```
- **Responses:**
    - `201 Created`: On successful ingestion. The response body includes the number of records inserted and a sample of the inserted data.
    - `400 Bad Request`: If the file content is missing or invalid.
    - `500 Internal Server Error`: If there is a database connection issue or other server-side problem.

### 2. Vessel Data Proxy API

- **Endpoint:** `GET /api/vessels`
- **Description:** Acts as a secure server-side proxy to the external VesselFinder API. It fetches live AIS (Automatic Identification System) data for a predefined geographic bounding box (the Arabian Sea off the Kerala coast).
- **Request Body:** None.
- **Responses:**
    - `200 OK`: Returns the raw JSON data from the VesselFinder API.
    - `500 Internal Server Error`: If the `VESSEL_FINDER_API_KEY` is not configured in the `.env` file.
    - `502 Bad Gateway`: If the server fails to fetch data from the external VesselFinder API.

---

## AI Services (Server Actions)

These functions are exposed as Next.js Server Actions and are powered by Google's Gemini model through the Genkit framework. They are called directly from the client-side components.

- `handleAnalysis(formData)`
  - **Flow:** `enableCrossDisciplinaryAnalysis`
  - **Description:** Performs a cross-disciplinary correlation analysis on four different datasets described in natural language.
  - **Input:** An object containing text descriptions for `oceanParameters`, `biodiversityData`, `fishDistributionData`, and `ecosystemHealthData`.
  - **Output:** A detailed analysis including key correlations, potential drivers, projected impact, and a confidence score.

- `handleReportGeneration(formData)`
  - **Flow:** `generateOceanographicReport`
  - **Description:** Generates a formal, structured report based on user-defined parameters.
  - **Input:** An object specifying `reportType`, `timePeriod`, `region`, `dataSourceFocus`, and optional `additionalContext`.
  - **Output:** A complete report with a title, executive summary, key findings, data analysis, and recommendations.

- `handleRealTimeDecision(formData)`
  - **Flow:** `supportRealTimeDecisions`
  - **Description:** Provides an immediate, AI-powered recommendation for a live maritime event.
  - **Input:** An object containing an `eventDescription` and optional `oceanographicData` and `fisheriesData`.
  - **Output:** A concise `recommendation` and a `rationale` explaining the AI's reasoning.

- `handleStandardization(formData)`
  - **Flow:** `standardizeDiverseDataSets`
  - **Description:** (This is the underlying AI for the `/api/ingest` endpoint). It takes a raw dataset and a description and attempts to convert it into a standardized format.
  - **Input:** An object with `datasetDescription` and the raw `dataset` as a string.
  - **Output:** The `standardizedDataset` and a `standardizationReport`.

- `handleChartExplanation(formData)`
  - **Flow:** `getChartExplanation`
  - **Description:** Generates a concise, natural language summary of a chart's data. Used in the AI Co-Pilot.
  - **Input:** An object containing `chartTitle` and `chartData` as a JSON string.
  - **Output:** A natural language `explanation` of the chart's trends and anomalies.

- `handleScenarioSimulation(formData)` / `handleMultiScenarioSimulation(formData)`
  - **Flows:** `simulateScenario`, `simulateMultiScenario`
  - **Description:** Simulates the impact of one or more environmental changes on the ocean health dataset. Used in the AI Co-Pilot.
  - **Input:** A natural language `scenario` (or an array of `scenarios`).
  - **Output:** An `explanation` of the projected impact and the full `simulatedData` array reflecting the changes.

- `handleSuggestion(formData)`
  - **Flow:** `getAnalysisSuggestion`
  - **Description:** Generates realistic sample text for the fields in the Cross-Disciplinary Analysis tool.
  - **Input:** A `category` name (e.g., 'oceanParameters').
  - **Output:** A text `suggestion`.

- `handleDnaAnalysis(formData)`
  - **Flow:** `analyzeDnaSequence`
  - **Description:** Performs a bioinformatic analysis on a raw DNA sequence.
  - **Input:** A `sequence` string.
  - **Output:** A structured report including GC content, likely organism type, potential gene functions, and a summary.
