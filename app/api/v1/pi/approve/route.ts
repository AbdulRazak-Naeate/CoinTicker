import { Order } from "@/models/Order"
import { NextRequest, NextResponse } from "next/server"
import { platformAPIClient } from "../../services/platformApiClient"
import connectDB from "../../lib/mongodb"

export async function POST(req: NextRequest) {
  connectDB()
  const body = await req.json()
  const { paymentId} = body

  if (!paymentId) {
    return NextResponse.json({ error: "Missing paymentId" }, { status: 400 })
  } 
  
  const currentPayment = await platformAPIClient.get(`/v2/payments/${paymentId}`);  
    console.log("currentPayment", currentPayment)
    if (!currentPayment.data || !currentPayment.data.metadata) {
  return NextResponse.json({ error: "Missing metadata in payment response" }, { status: 400 });
}

    //return NextResponse.json({ currentPayment }, { status: 200 })
    // console.log("currentPayment.data", currentPayment.data)
     const { metadata,amount} = currentPayment.data; // axios wraps server JSON in currentPayment.data
     console.log("metadata", metadata)
     const user = metadata.user;
     const plan = metadata.plan;
     const userId = user.userId
     const username =  user.username
     

     const payment =  await Order.findOne({pi_payment_id:paymentId})

    if (payment) {
      return NextResponse.json({ error: "Payment already exists" }, { status: 400 })
    }
   

    if (!amount) {
      return NextResponse.json({ error: "Missing amount in metadata" }, { status: 401 })
    }
   const savedPayment = {user:userId,username:username, plan:plan,amount:amount, quantity: 1, status: "Pending", pi_payment_id: paymentId, txid: "null", createdAt: new Date(), updatedAt: new Date()}
       console.log("savedPayment", savedPayment)
     Order.create(savedPayment)
  // Store this info temporarily or log it
  console.log("Approve Payment:", paymentId, plan, username)

  await platformAPIClient.post(`/v2/payments/${paymentId}/approve`);



  return NextResponse.json({ success: true })
}
