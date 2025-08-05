import cron from 'node-cron';
import { fetchAndCacheTickerData } from '../utils';

export function startCronJob() {
  cron.schedule('*/1 * * * *', async () => {
    console.log('⏰ Running scheduled ticker refresh');
    await fetchAndCacheTickerData();
  });
}
