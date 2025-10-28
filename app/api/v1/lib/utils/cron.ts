import cron from 'node-cron';
import { fetchAndCacheTickerData } from '../utils';
import { SubscriptionServices } from '../SubscriptionServices';

export function startCronJob() {
  cron.schedule('*/1 * * * *', async () => {
    console.log('⏰ Running scheduled ticker refresh');
    await fetchAndCacheTickerData();
    const subscriptionService = SubscriptionServices.getInstance();

    await subscriptionService.resetsubscriptionUsage();
    console.log('⏰ Running scheduled free tier usage reset');

  });
}

