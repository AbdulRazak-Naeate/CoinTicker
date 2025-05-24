import { Order } from "@/app/models/Order"
import { NextResponse } from "next/server"
import { platformAPIClient } from "../../services/platformApiClient"
import connectDB from "../../lib/mongodb"

export async function POST(req: Request) {
  connectDB()
  const body = await req.json()
  const { paymentId} = body

  if (!paymentId) {
    return NextResponse.json({ error: "Missing paymentId" }, { status: 400 })
  } 
  
  const currentPayment = await platformAPIClient.get(`/v2/payments/${paymentId}`);  
    console.log("currentPayment", currentPayment)
    //return NextResponse.json({ currentPayment }, { status: 200 })

     const user =  currentPayment.metadata.user
     const plan =  currentPayment.metadata.plan
     const userId = user.userId
     const username =  user.username
     

     const payment =  await Order.findOne({pi_payment_id:paymentId})

    if (payment) {
      return NextResponse.json({ error: "Payment already exists" }, { status: 400 })
    }
    console.log("username", username)
    console.log("userId", userId)
   const savedPayment = {user:userId,username:username, plan:plan, quantity: 1, status: "Pending", pi_payment_id: paymentId, txid: "null", createdAt: new Date(), updatedAt: new Date()}
       console.log("savedPayment", savedPayment)
     Order.create(savedPayment)
  // Store this info temporarily or log it
  console.log("Approve Payment:", paymentId, plan, username)

  await platformAPIClient.post(`/v2/payments/${paymentId}/approve`);



  return NextResponse.json({ success: true })
}
