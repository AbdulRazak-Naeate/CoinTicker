import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardFooter, CardTitle } from './ui/card'
import { axiosClient } from '../lib/axiosClient';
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
              <div className='flex items-center justify-between mt-2'>
                <div className='text-sm'>π{transaction.amount}</div>
                <div className='text-sm text-muted-foreground'>{truncate(transaction.txid, 20)}</div>
                <div className='text-sm'>{new Date(transaction.createdAt).toLocaleDateString()}</div>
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
