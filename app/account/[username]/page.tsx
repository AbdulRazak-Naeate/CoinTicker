"use client"
import React from 'react'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../../components/ui/breadcrumb'
import { Sheet, SheetTrigger } from '../../components/ui/sheet'
import { Button } from '../../components/ui/button'
import EditUser from '../../components/EditUser'
import TransactionList from '../../components/TransactionList'
import { useAppSelector } from '../../store/hooks'
import UserProfile from '../../components/UserProfile'
import AuthLayout from '@/app/components/AuthLayout'
const Page = () => {

  const { user ,loading} = useAppSelector((state) => state.piAuth);
     console.log(user)
  return (

     <AuthLayout defaultOpen={true}>
              <div>
            <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbLink href="/components">Users</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbPage>{user?.username}</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
            </Breadcrumb>

  {/* CONTAINER */}
  <div className='mt-4 flex flex-col xl:flex-row gap-8'>

   {/*  LEFT  */}

   <div className='w-full xl:w-1/3  space-y-6'>
   

    {/*  INFORMATION BADGES CONTAINER  */}
    <div className='bg-primary-foreground p-4 rounded-lg'>
    <div className='flex items-center justify-between'>
    <h1 className='text-xl  font-semibold'>User Information</h1>
      <Sheet>
        <SheetTrigger asChild>
            <Button>Update
            </Button></SheetTrigger>
         <EditUser/>
       </Sheet>

    </div>
    <div className='space-y-4 mt-4'>
      {user && <UserProfile user={user} />}
     {/*  <div className='flex flex-col gap-2 mb-8'>
        <p className='text-sm text-muted-foreground'>Profile Completion</p>
        <Progress value={33} />

      </div>

      <div className='flex items-center gap-2'>
        <span className='text-sm text-muted-foreground'>Username:</span>
        <span>{user?.username}</span>
      </div> 

      <div className='flex items-center gap-2'>
        <span className='text-sm text-muted-foreground'>Email:</span>
        <span>{user?.email}</span>
      </div>
 */}
      

    </div>

    </div>
   
   {/*  <div className='bg-primary-foreground p-4 rounded-lg'>
     <CardList title="Latest Transactions" />

   </div> */}
   </div>

    {/*  RIGHT  */}
   <div className='w--full xl:w-2/3 space-y-6'>

      {/*  CARD LIST  CONTAINER  */}
      <div className='bg-primary-foreground p-4 rounded-lg space-y-2' >

        {user && !loading && <TransactionList user={ String(user.userId) } />}
      </div>

      {/*   CHART CONTAINER 
     <div className='bg-primary-foreground p-4 rounded-lg'>
        <h1 className='text-xl font-semibold'>User Activity</h1>
       <AppLineChart />
     </div> */}
  </div>

    </div>
    </div>
         
       </AuthLayout>
    
  )
}

export default Page
