import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import fs from 'fs/promises';
import path from 'path';
import { Ticker } from "../ticker/ticker";

const CACHE_PATH = path.join(process.cwd(),'../cache/tickerCache.json');

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const cacheDir = path.join(process.cwd(), 'lib/cache');
const cacheFile = path.join(cacheDir, 'tickerCache.json');

async function ensureCacheDir() {
  try {
    await fs.mkdir(cacheDir, { recursive: true });
  } catch {}
}


export async function fetchAndCacheTickerData() {
  try {
    ensureCacheDir()
   // const response = await fetch('https://example.com/api/ticker'); // Replace with real URL
       const ticker = new Ticker("64883", "GHS", 345);
   
    const response = await ticker.getRates();
    if (!response) throw new Error('Failed to fetch');

    //const data = await response.json();
    
    // Save data to file
    await fs.writeFile(cacheFile, JSON.stringify({ response, updatedAt: new Date().toISOString() }, null, 2));
    
    return { success: true, ticker };
  } catch (error) {
    console.error('❌ External fetch failed:', error);

    try {
      const fallback = await fs.readFile(CACHE_PATH, 'utf-8');
      const json = JSON.parse(fallback);
      return { success: false, fallback: true, data: json.data };
    } catch (readError) {
      console.error('❌ Failed to read fallback file:', readError);
      return { success: false, fallback: false, data: null };
    }
  }
}


