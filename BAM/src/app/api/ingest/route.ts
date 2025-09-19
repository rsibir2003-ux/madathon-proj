// src/app/api/ingest/route.ts
import { NextResponse } from 'next/server';
import { MongoClient, ServerApiVersion } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

// A basic CSV parser
function parseCSV(csv: string) {
  const lines = csv.trim().split('\n');
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map(h => h.trim());
  const records = lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    return headers.reduce((obj, header, index) => {
      // Attempt to convert numeric values
      const value = values[index];
      (obj as any)[header] = !isNaN(Number(value)) && value !== '' ? Number(value) : value;
      return obj;
    }, {});
  });
  return records;
}

export async function POST(req: Request) {
  let client: MongoClient | undefined;
  try {
    const { fileContent } = await req.json();
    
    if (!fileContent || typeof fileContent !== 'string') {
      return NextResponse.json({ message: 'Invalid file content provided.' }, { status: 400 });
    }

    const records = parseCSV(fileContent);
    if (records.length === 0) {
      return NextResponse.json({ message: 'No records found in CSV.' }, { status: 400 });
    }

    // Add ingestion timestamp to each record
    const timestampedRecords = records.map(record => ({
      ...record,
      ingestedAt: new Date(),
    }));

    client = new MongoClient(MONGODB_URI, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });

    await client.connect();
    const db = client.db("AquaInsight");
    const collection = db.collection('ocean_data');

    const result = await collection.insertMany(timestampedRecords);

    return NextResponse.json({ 
      message: `Successfully inserted ${result.insertedCount} records.`,
      insertedCount: result.insertedCount,
      records: timestampedRecords.slice(0, 5) // Return a sample of inserted records
    }, { status: 201 });

  } catch (error) {
    console.error('Ingestion API Error:', error);
    let message = 'Failed to ingest data.';
    if (error instanceof Error) {
        message = error.message;
    }
    return NextResponse.json({ message }, { status: 500 });
  } finally {
    if (client) {
      await client.close();
    }
  }
}
