import connectDB from "@/app/api/v1/lib/mongodb";
import { Payment } from "@/app/models/Payment";
import { NextResponse,NextRequest } from "next/server";
import PiNetwork from "pi-backend";


export async function POST(req: NextRequest) {
  await connectDB();
  const apiKey = process.env.PI_API_KEY
  const walletPrivateSeed = process.env.WALLET_PRIVATE_SEED
    if (!apiKey || !walletPrivateSeed) {
        throw new Error("Environment variables PI_API_KEY and WALLET_PRIVATE_SEED must be defined");
    }  
     const pi = new PiNetwork(apiKey, walletPrivateSeed);

  try {
    const { uid, amount, /* ourpay ,*/ memo, storeId } = await req.json();
    const productid = null;
    const ordernumber = null;
    //const debitAmount = -amount;

    const paymentData = {
      amount,
      memo,
      metadata: {
        productid,
        ordernumber,
        storeid: storeId,
      },
      uid,
    };

    const inCompletePayment = await pi.getIncompleteServerPayments();
    const inCompletePayments = inCompletePayment;

    if (inCompletePayments.length > 0) {
      for (const payment of inCompletePayments) {
        const transaction = payment.transaction;
        const paymentId = payment.identifier;

        if (!transaction) {
          await pi.cancelPayment(paymentId);
        } else {
          const txid = transaction.txid;
          await Payment.updateOne({ uid, payment_id: paymentId }, { $set: { txid } });

          const completedPayment = await pi.completePayment(paymentId, txid);
         // const storeBalance = await updateBalance(debitAmount, storeId);

          return NextResponse.json({
            status: 201,
            completedPayment,
            account: 'storeBalance',
          });
        }
      }
    } else {
      // initiate new payment
      let paymentId: string;
      try {
        paymentId = await pi.createPayment(paymentData);

        const payment = new Payment({
          uid,
          amount,
          memo,
          payment_id: paymentId,
          txid: 'NULL',
        });

        await payment.save();

        const txid = await pi.submitPayment(paymentId);

        await Payment.updateOne(
          { uid, payment_id: paymentId },
          { $set: { txid } }
        );

        const completedPayment = await pi.completePayment(paymentId, txid);
      //  const storeBalance = await updateBalance(debitAmount, storeId);
        const withdrawalHistory = await Payment.findOne({ uid });

        return NextResponse.json({
          status: 200,
          completedPayment,
          account: 'storeBalance',
          withdrawalHistory,
        });
      } catch (error: unknown) {
        let errRes = 'unknown_error';
        if (typeof error === 'object' && error !== null && 'response' in error) {
          const errObj = error as { response?: { data?: { error?: string } } };
          errRes = errObj.response?.data?.error ?? 'unknown_error';
        }

        if (errRes === 'too_many_payments') {
          return NextResponse.json({ status: 501, completedPayment: null, error: errRes });
        } else if (errRes === 'too_many_cancelled_payments') {
          return NextResponse.json({ status: 502, completedPayment: null, error: errRes });
        } else {
          return NextResponse.json({ status: 500, completedPayment: null, error: errRes });
        }
      }
    }

    return NextResponse.json({
      status: 500,
      completedPayment: null,
      error: 'Unexpected error occurred',
    });
  } catch (err) {
    console.error('Withdraw route error:', err);
    return NextResponse.json({
      status: 500,
      completedPayment: null,
      error: String(err),
    });
  }
}
