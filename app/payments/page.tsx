 
import { columns, Payment } from './columns'
import { DataTable } from './data-tables'
const getData = async () :Promise<Payment[]> => {
    return [
        {
            id: "1", 
            status: "pending",
            amount: 100,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "2", 
            status: "success",
            amount: 899,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "3", 
            status: "failed",
            amount: 233,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "4", 
            status: "pending",
            amount: 34,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "5", 
            status: "success",
            amount: 2009,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "6", 
            status: "failed",
            amount: 400,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "7", 
            status: "failed",
            amount: 312,
            name: "hassan",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "8", 
            status: "pending",
            amount: 100,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "9", 
            status: "success",
            amount: 899,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "10", 
            status: "failed",
            amount: 233,
            name: "Awal",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "11", 
            status: "pending",
            amount: 34,
            name: "Mumin",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        }, 
        {
            id: "12", 
            status: "success",
            amount: 2009,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "13", 
            status: "failed",
            amount: 400,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "14", 
            status: "failed",
            amount: 312,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "15", 
            status: "pending",
            amount: 100,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "16", 
            status: "success",
            amount: 899,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "17", 
            status: "failed",
            amount: 233,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "18", 
            status: "pending",
            amount: 34,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "19", 
            status: "success",
            amount: 2009,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "20", 
            status: "failed",
            amount: 400,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "21", 
            status: "failed",
            amount: 312,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "22", 
            status: "pending",
            amount: 100,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "23", 
            status: "success",
            amount: 899,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },
        {
            id: "24", 
            status: "failed",
            amount: 233,
            name: "abdulrazak",
            email: "qVhZi@example.com",
            date: new Date("2023-01-01")
        },

    ]
}
const page = async () => {
  const data = await getData()
  return (
    <div className=''>
        <div className='mb-8 px-4 py-2 bg-secondary rounded-md'>
            <h1 className='font-semibold'>All Payments</h1>
            <DataTable data={data} columns={columns }/>
        </div>
    </div>
  )
}  

export default page