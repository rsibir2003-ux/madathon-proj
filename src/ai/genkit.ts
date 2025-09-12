'use server';
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {firebase} from '@genkit-ai/firebase';

const ai = genkit({
  plugins: [
    googleAI(),
    firebase(), // Initialize firebase plugin
  ],
  flowStateStore: 'firestore',
  traceStore: 'firestore',
});

export {ai};
