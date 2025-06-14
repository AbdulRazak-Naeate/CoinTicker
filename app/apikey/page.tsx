"use client"
import { useEffect, useState } from "react"
import { ClipboardCopy, RefreshCcw, ShieldOff } from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { activateApiKey, createApiKey, deactivateApiKey, regenerateApiKey } from "../store/piAuthSlice"
import { APIKey } from "../types/piAuth"
import UsageCard from "../components/UsageCard"
import APIGuideTabs from "../components/APIGuideTabs"


export default function APIKeyPage() {
  const [apiKey, setApiKey] = useState<APIKey | null>(null)
  //const [loading, setLoading] = useState(false)
    const { user, apikey,loading} = useAppSelector((state) => state.piAuth);
    const dispatch = useAppDispatch();
     
  /**
   * Handles the creation of an API key by calling the createApiKey thunk and
   * updating the component state with the response.
   *
   * @remarks
   *
   * This function is triggered when the "Create API Key" button is clicked.
   * It sets the loading state to true, dispatches the createApiKey thunk, and
   * updates the component state with the response. If the response is successful,
   * it also displays a toast message with the API key. If the response fails, it
   * displays a toast message with an error message.
   *
   * @returns {Promise<void>}
   */
  const handleCreateKey = async () => {
   // setLoading(true)
    try {
      /* const res = await axiosClient.post("/api/auth/keys",{userId:user?.userId})
      
      const data = await res.data */
     if (user) {
        dispatch(createApiKey( user.userId /**/))
      }
      

       if(!loading && apikey) setApiKey(apikey)

      toast( "API Key created",{description: "You can now use this key in your requests." })
    } catch {
      toast("Error",{description: "Failed to create API key." })
    } finally {
      //setLoading(false)
    }
  }

  const handleRegenerateKey = async () => {
    if (!apiKey) return
    //setLoading(true)
    try {
      dispatch(regenerateApiKey({ userId: user?.userId ? user?.userId.toString() : '', oldKey: apiKey.key }))
      
      toast("Success", {
        description: "Regenerate new API key,remember to copy the new key and replace in your app."
       
      })

    } catch {
        toast("Error", {
            description: "Failed to regenerate API key.",
           /*  action: {
              label: "Undo",
              onClick: () => console.log("Undo"),
            }, */
          })
    } finally {
      //setLoading(false)
    }
    
  }

  const handleActivateKey = async () => {
    if (!apiKey) return
    dispatch(activateApiKey({ userId: user?.userId ? user.userId.toString() : '', key: apiKey.key }))
    
    setApiKey(apiKey)
    
  if (apiKey.isActive) {
    toast( "API Key activated")
  }
  }
  const handleDeactivateKey = async () => {
      
    try {
      if (!apiKey) return
        console.log('userId', user?.userId ? user.userId.toString() : '')
        dispatch(deactivateApiKey({ userId: user?.userId ? user.userId.toString() : '', key: apiKey.key }))
      setApiKey(apiKey)

      if(!apiKey.isActive){
         toast( "API Key deactivated")
      }
    } catch (err) { 
      toast( "Error",{ description: "Failed to deactivate API key. "+err })
    } finally {
      //setLoading(false)
    }
  }

  const handleCopy = () => {
    if (!apiKey) return
    navigator.clipboard.writeText(apiKey.key)
    toast( "Copied to clipboard")
  }
   useEffect(() => {
    console.log("API Key:", apikey)
    console.log("user:",  user?.userId)
    if(!loading && apikey) setApiKey(apikey)

   }, [apikey, loading, user])
  return (
   <div className="grid lg:grid-cols-2 md:grid-cols-2 gap-4">
        <div className="bg-primary-foreground p-4 rounded-lg">
      
      <Card className="border rounded-2xl shadow-md">
        <CardHeader>
          <ShieldOff className="w-4 h-4 mr-2" />
          <CardTitle className="text-2xl">Manage API Key</CardTitle>
          
        </CardHeader>
        <CardContent>
          {apiKey ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Input readOnly value={apiKey.key} className="text-sm font-mono" />
                <Button variant="outline" onClick={handleCopy}>
                  <ClipboardCopy className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Status:{" "}
                <span
                  className={cn("font-semibold", {
                    "text-green-600": apiKey.isActive,
                    "text-red-500": !apiKey.isActive,
                  })}
                >
                  {apiKey.isActive ? "Active" : "Inactive"}
                </span>
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground">No API key generated yet.</p>
          )}
        </CardContent>
        <CardFooter className="flex gap-2 flex-wrap">
          {!apiKey ? (
            <Button onClick={handleCreateKey} disabled={loading}>
              Create API Key
            </Button>
          ) : (
            <>
            {apiKey.isActive ? (
              <>
                <Button onClick={handleRegenerateKey} variant="secondary" disabled={loading}>
                  <RefreshCcw className="w-4 h-4 mr-1" /> Regenerate
                </Button>
                <Button onClick={handleDeactivateKey} variant="destructive" disabled={loading}>
                  <ShieldOff className="w-4 h-4 mr-1" /> Deactivate
                </Button>
              </>
            ) : (
              <Button onClick={handleActivateKey} disabled={loading}>
                Activate Key
              </Button>
            )}
          </>
          )}
        </CardFooter>
      </Card>
      
    { apiKey && <APIGuideTabs/>}
    </div>


    <div className="p-4 rounded-lg">
       { !loading && user &&  apikey && <UsageCard userId={user?.userId ? user?.userId.toString() : ''}/>}
    </div>
   </div>
  )
}


