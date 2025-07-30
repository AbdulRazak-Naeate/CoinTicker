"use client"

import {  useAppSelector } from "../store/hooks"

import AuthLayout from "../components/AuthLayout"
import APIKeySection from "../components/APIKeySection"


export default function APIKeyPage() {
  //const [loading, setLoading] = useState(false)
    const { user,loading} = useAppSelector((state) => state.piAuth);
     
 
  return (
   <AuthLayout defaultOpen={true}>
              {!loading && user && <APIKeySection  />}
     
   </AuthLayout>
  )
}


