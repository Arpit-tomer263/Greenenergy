import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-project-locations.ts';
import '@/ai/flows/summarize-contact-messages.ts';
import '@/ai/flows/generate-service-descriptions.ts';