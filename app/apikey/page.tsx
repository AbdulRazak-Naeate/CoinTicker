"use client"

import {  useAppSelector } from "../store/hooks"

import AuthLayout from "../components/AuthLayout"
import APIKeySection from "../components/APIKeySection"


export default function APIKeyPage() {
  //const [loading, setLoading] = useState(false)
    const { user,loading} = useAppSelector((state) => state.piAuth);
     
 
  return (
   <AuthLayout >
              {!loading && user && <APIKeySection  />}
     
   </AuthLayout>
  )
}


