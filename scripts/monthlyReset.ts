import cron from 'node-cron';
import { SubscriptionServices } from '../app/api/v1/lib/SubscriptionService';
import connectDB from '../app/api/v1/lib/mongodb';


async function startMonthlyReset() {
  await connectDB(); // Ensure DB is connected before running jobs

  cron.schedule('0 0 1 * *', async () => {
    console.log('Running monthly free plan reset...');
    await SubscriptionServices.getInstance().resetFreePlanMonthly();
  });

  console.log('Monthly reset cron job scheduled.');
}

startMonthlyReset();
