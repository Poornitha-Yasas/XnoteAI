/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

const GEMINI_MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.5-flash-lite';

export { ai, GEMINI_MODEL };
export default ai;
