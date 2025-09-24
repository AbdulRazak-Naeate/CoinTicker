import { platformAPIClient } from "@/api/v1/services/platformApiClient";
import { Order } from "@/models/Order";
import { User } from "@/models/User";
import { NextResponse } from "next/server"


export async function POST(req: Request) {
  try {
    const body = await req.json()

    const { paymentId, txid } = body

    if (!paymentId || !txid) {
      return NextResponse.json({ error: "Missing paymentId or txid" }, { status: 400 })
    }

    // Mark order as paid
    await Order.updateMany(
      { pi_payment_id: paymentId },
      { $set: { txid, paid: true, status: 'Paid' } }
    );
   

    // Example: Lookup payment record from earlier `/approve` step
    // Assume you stored it in DB: { paymentId, plan, username }

    // 🔁 Simulated: Fetch payment record by paymentId
    const paymentRecord = await getPaymentById(paymentId) 
    if (paymentRecord) {
        // Notify Pi server
    await platformAPIClient.post(`/v2/payments/${paymentId}/complete`, { txid });
    
    }else{
          await platformAPIClient.post(`/v2/payments/${paymentId}/cancel`, { txid });

// Optional: You can verify txid with Pi Network if needed
      return NextResponse.json({ error: "Payment record not found cancelling ..." }, { status: 404 })
    }

    const { username, plan } = paymentRecord

    // 🎯 Update user’s subscription plan
   const user =  await updateUserPlanByUsername(username, plan) 

    return NextResponse.json({
      user: user,
      success: true,
      message: `User ${username} upgraded to ${plan} plan.`,
    })
  } catch (err) {
    console.error("Error in /complete:", err)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// 🧪 Mock functions (replace with DB logic)
async function getPaymentById(paymentId: string) {

    const payment = await Order.findOne({ pi_payment_id: paymentId })
    if(!payment) {
      return null
    }

  return {
    username: payment.username,
    plan:payment.plan,
    paymentId: payment.pi_payment_id,
  }
}

async function updateUserPlanByUsername(username: string, plan: string) {
  console.log(`Updating ${username}'s plan to ${plan}...`)

  // update user...
 const user =  await User.findOneAndUpdate({ username }, { subscriptionPlan: plan, planRenewedDate: new Date() },{ new: true })
  if (!user) {
    return null
  }
  return user //{ username, plan }
}
