import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardFooter, CardTitle } from './ui/card'
import { axiosClient } from '../lib/axiosClient';
import { toast } from "sonner"
import { CopyIcon } from 'lucide-react';
// Remove incorrect import


interface Transaction {
  _id: string;
  plan: string;
  amount: number;
  txid: string;
  createdAt: string;
  // add other transaction properties if needed
}

// Utility function to truncate a string
function truncate(str: string, n: number) {
  return str.length > n ? str.slice(0, n) + '...' : str;
}

const TransactionList = ({ user}: { user: string }) => {

     const [transactions, setTransactions] = useState<Transaction[]>([]);
   const [isLoadTransactions, setLoadTransactions] = useState(false);

    useEffect(() => {
      console.log('Fetching transactions for user:', user);
    // Fetch data or perform side effects here
    const Transactions = async () => {
        const response = await axiosClient.get(`/api/v1/transactions/${user}`);
        console.log('Transactions:', response.data);
        setTransactions(response.data);
    };
    if (!isLoadTransactions) {
        Transactions();
    }

    return () => {
        setLoadTransactions(true);
    }

}, [isLoadTransactions, user]);
  return (

    <div>
      <h1 className='text-lg font-medium mb-6'>Latest Transactions</h1>
      {transactions.length > 0 ? (
        <div className='flex flex-col gap-2'>
          {transactions.map((transaction) => (
            <Card key={transaction?._id} className='flex-row items-center justify-between gap-4 p-4'>
              <CardContent className='flex-1 p-0'>
                <CardTitle className='text-sm font-medium'>{transaction.plan}</CardTitle>
              <div className='flex flex-start flex-wrap items-center justify-between mt-2 md:flex-nowrap md:items-start'>
                <div className='text-sm flex-shrink-0'>π{transaction.amount}</div>
                <div className="text-sm text-muted-foreground flex items-center gap-2">
  <span className="hidden md:block">
    {truncate(transaction.txid, 30)}
  </span>
  <span className="md:hidden">
    {truncate(transaction.txid, 10)}
  </span>
  <button
    className="text-muted-foreground hover:text-primary focus-visible:ring-ring focus-visible:ring-2 focus:outline-none"
    onClick={() => {
      navigator.clipboard.writeText(transaction.txid);
      toast.success("Transaction ID copied to clipboard!");
    }}
  >
    <CopyIcon className="inline-block w-4 h-4" />
  </button>
</div>

                <div className='text-sm flex-shrink-0'>{new Date(transaction.createdAt).toLocaleDateString()}</div>
              </div>
         </CardContent>
            <CardFooter className='p-0'>{/* new Date(transaction.createdAt).toLocaleDateString() */}</CardFooter>
          </Card>
        ))}
      </div>) : (<div>No transactions found.</div>)}
    </div>
  )
}

export default TransactionList
