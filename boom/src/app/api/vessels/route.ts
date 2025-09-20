
import { NextResponse } from 'next/server';
import axios from 'axios';

// This route handler acts as a proxy to the VesselFinder API
// to avoid CORS issues in the browser.
export async function GET(req: Request) {
  const VESSEL_FINDER_API_KEY = process.env.VESSEL_FINDER_API_KEY;

  if (!VESSEL_FINDER_API_KEY) {
    console.error('Vessel Finder API key is not set.');
    // Return a pre-canned response if the API key isn't available
    return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 });
  }

  // Bounding box for the Arabian Sea off the Kerala coast
  const bbox = '8,70,14,78';
  const url = `https://api.vesselfinder.com/api/pub/pro.json?userkey=${VESSEL_FINDER_API_KEY}&bbox=${bbox}`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Accept': 'application/json',
      }
    });
    
    return NextResponse.json(response.data);

  } catch (error) {
    console.error('Error fetching from VesselFinder API:', error);
    let errorMessage = 'Failed to fetch vessel data.';
    if (axios.isAxiosError(error)) {
        errorMessage = error.message;
    }
    return NextResponse.json({ error: 'Failed to fetch external data.', details: errorMessage }, { status: 502 }); // 502 Bad Gateway
  }
}
