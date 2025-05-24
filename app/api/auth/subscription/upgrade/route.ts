import { NextRequest } from 'next/server';
import { SubscriptionService } from '@/lib/SubscriptionService';
import { PiPaymentService } from '@/lib/PiPaymentService';
import { User, SubscriptionPlan } from '@/models/User';
import connectDB from '@/lib/mongodb';

export async function POST(request: NextRequest) {
  await connectDB();

  try {
    const { userId, plan } = await request.json();

    if (!userId || !plan) {
      return Response.json(
        { error: 'User ID and plan are required' },
        { status: 400 }
      );
    }

    const user = await User.findById(userId);
    if (!user) {
      return Response.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Validate plan upgrade
    const plans: SubscriptionPlan[] = ['free', 'pro', 'enterprise'];
    if (!plans.includes(plan)) {
      return Response.json(
        { error: 'Invalid subscription plan' },
        { status: 400 }
      );
    }

    const currentPlanIndex = plans.indexOf(user.subscriptionPlan);
    const newPlanIndex = plans.indexOf(plan);

    if (newPlanIndex <= currentPlanIndex) {
      return Response.json(
        { error: 'Cannot downgrade plan. Please contact support.' },
        { status: 400 }
      );
    }

    // Create Pi payment
    const piPaymentService = PiPaymentService.getInstance();
    const paymentId = await piPaymentService.createPayment(userId, plan, await piPaymentService.getPlanPrice(plan));

    return Response.json({
      paymentId,
      plan,
      priceInPi: await piPaymentService.getPlanPrice(plan)
    });

  } catch (error) {
    console.error('Plan upgrade error:', error);
    return Response.json(
      { error: 'Failed to initiate plan upgrade' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  await connectDB();

  try {
    const { userId, plan, paymentId } = await request.json();

    if (!userId || !plan || !paymentId) {
      return Response.json(
        { error: 'User ID, plan, and payment ID are required' },
        { status: 400 }
      );
    }

    // Verify payment
    const piPaymentService = PiPaymentService.getInstance();
    const payment = await piPaymentService.verifyPayment(paymentId);

    if (payment.status !== 'completed') {
      return Response.json(
        { error: 'Payment not completed' },
        { status: 400 }
      );
    }

    // Update subscription
    const subscriptionService = SubscriptionService.getInstance();
    await subscriptionService.upgradePlan(userId, plan);

    const user = await User.findById(userId);
    return Response.json({
      userId: user?._id,
      plan: user?.subscriptionPlan,
      updatedAt: user?.updatedAt
    });

  } catch (error) {
    console.error('Payment verification error:', error);
    return Response.json(
      { error: 'Failed to verify payment and upgrade plan' },
      { status: 500 }
    );
  }
}