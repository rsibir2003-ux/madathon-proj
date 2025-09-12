// src/lib/data.ts
export type ClassificationLevel = "public" | "restricted" | "confidential";

export type AuditLogEntry = {
  event_id: string;
  timestamp: string; // ISO 8601
  actor_id: string;  // user id or system
  action: "create" | "update" | "delete" | "verify" | "ingest";
  notes?: string;
};

export type KeralaRecord = {
  record_id: string;             // UUID v4
  district: string;              // e.g., "Ernakulam"
  local_body: string | null;     // Panchayat/Municipality/Corporation
  department: string;            // "Health" | "Transport" | "Fisheries", etc.
  sector: string;                // "economy" | "environment" | "security" | "agriculture" | etc.
  data_source: string;           // "iot" | "satellite" | "dept_api" | "citizen_report"
  source_id?: string;            // original id from provider
  classification_level: ClassificationLevel;
  languages: string[];           // e.g., ["ml-IN","en-IN"]
  timestamp: string;             // ISO 8601 of observation / event
  recorded_at: string;           // ISO 8601 when record was ingested
  metric_name?: string;          // "rainfall", "accidents", "yield_estimate"
  value?: number | null;         // numeric metric value, if applicable
  unit?: string | null;          // "mm", "vehicles", "₹", etc.
  geo?: { lat: number; lon: number } | null; // optional geo point
  attachments?: string[];        // optional URLs to documents or media (signed URLs)
  tags?: string[];               // domain tags for search
  audit_log: AuditLogEntry[];    // chronological events
  verified: boolean;
  privacy_masked?: boolean;      // whether PII was removed
  schema_version: string;        // for evolving schema migrations
};
