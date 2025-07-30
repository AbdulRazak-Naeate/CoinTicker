
import React from 'react'
import SubscriptionPlans from '../components/SubscriptionPlans'
import AuthLayout from '../components/AuthLayout';

const page = () => {
        
  return (
      <AuthLayout defaultOpen={true}>
      <SubscriptionPlans />
    </AuthLayout>
  )
}

export default page