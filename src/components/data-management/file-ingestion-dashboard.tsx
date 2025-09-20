'use client';

import React, { useState } from "react";
import Papa from "papaparse";

// Type definition for a row of data
type DataRow = { [key: string]: string | number };

const DataManagement: React.FC = () => {
  // State to hold all merged rows
  const [masterData, setMasterData] = useState<DataRow[]>([]);
  // State to hold all unique headers (columns)
  const [masterHeaders, setMasterHeaders] = useState<string[]>([]);
  // State for error messages
  const [error, setError] = useState<string | null>(null);

  /**
   * Merges new data into the master dataset.
   * Ensures all unique headers are preserved and rows align with them.
   */
  const mergeData = (currentData: DataRow[], newData: DataRow[]) => {
    // Collect unique headers from current data, new data, and existing masterHeaders
    const allHeaders = Array.from(
      new Set([
        ...masterHeaders,
        ...currentData.flatMap((row) => Object.keys(row)),
        ...newData.flatMap((row) => Object.keys(row)),
      ])
    );

    // Align rows so every row has a value for every header (fill with "")
    const alignRows = (rows: DataRow[]) =>
      rows.map((row) => {
        const alignedRow: DataRow = {};
        allHeaders.forEach((h) => {
          alignedRow[h] = row[h] ?? "";
        });
        return alignedRow;
      });

    // Merge aligned rows
    const merged = [...alignRows(currentData), ...alignRows(newData)];

    return { merged, allHeaders };
  };

  /**
   * Handles a new CSV file upload.
   * Uses PapaParse to parse the file into JSON objects.
   */
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset error
    setError(null);

    // Parse CSV
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        try {
          const newData: DataRow[] = result.data as DataRow[];

          if (!Array.isArray(newData) || newData.length === 0) {
            setError("Uploaded file is empty or invalid.");
            return;
          }

          // Merge into master dataset
          const { merged, allHeaders } = mergeData(masterData, newData);

          setMasterData(merged);
          setMasterHeaders(allHeaders);
        } catch (err) {
          setError("Error while merging data. Please check file format.");
        }
      },
      error: () => {
        setError("Failed to parse the uploaded CSV file.");
      },
    });

    // Reset file input so same file can be re-uploaded if needed
    event.target.value = "";
  };

  /**
   * Downloads the current master dataset as a CSV.
   */
  const downloadCSV = () => {
    if (masterData.length === 0) {
      setError("No data available to download.");
      return;
    }

    const csv = Papa.unparse({
      fields: masterHeaders,
      data: masterData.map((row) => masterHeaders.map((h) => row[h] ?? "")),
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "master_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📊 Data Management</h2>

      {/* File upload */}
      <input type="file" accept=".csv" onChange={handleFileUpload} />
      <button
        style={{ marginLeft: "10px", padding: "5px 10px" }}
        onClick={downloadCSV}
      >
        ⬇ Download Merged CSV
      </button>

      {/* Error messages */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Preview table */}
      <h3 style={{ marginTop: "20px" }}>🔎 Preview</h3>
      {masterData.length > 0 ? (
        <div style={{ maxHeight: "400px", overflow: "auto" }}>
          <table border={1} cellPadding={5} cellSpacing={0}>
            <thead>
              <tr>
                {masterHeaders.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {masterData.map((row, idx) => (
                <tr key={idx}>
                  {masterHeaders.map((header) => (
                    <td key={header + idx}>{row[header]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No data uploaded yet.</p>
      )}
    </div>
  );
};

export default DataManagement;
