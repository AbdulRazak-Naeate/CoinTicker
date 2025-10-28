import { ClipboardCopy, RefreshCcw, ShieldOff } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import APIGuideTabs from "./APIGuideTabs"
import UsageCard from "./UsageCard"
import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { activateApiKey, createApiKey, deactivateApiKey, regenerateApiKey } from "../store/piAuthSlice"
import { toast } from "sonner"
import { APIKey } from "../types/piAuth"
import { cn } from "../lib/utils"
/* import { Sheet, SheetTrigger } from "./ui/sheet"
import EditUser from "./EditUser" */

const APIKeySection = () => {
     const [apiKey, setApiKey] = useState<APIKey | null>(null)
      //const [loading, setLoading] = useState(false)
        const { user, apikey,loading} = useAppSelector((state) => state.piAuth);
        const dispatch = useAppDispatch();
  const handleCreateKey = async () => {
   // setLoading(true)
    try {
      /* const res = await axiosClient.post("/api/auth/keys",{userId:user?.userId})
      c
      const data = await res.data */
      console.log("User info:", user);
     if (user /* && user.email */) {
          if(user.userId) {
             console.log("User ID:", user.userId);
             
             dispatch(createApiKey( user.userId.toString()))
          }
      }else{
        toast("Error",{description: "Update email and try again." })
        return
      }
        console.log("API Key from state:", apikey);
       if(!loading && apikey) {
        setApiKey(apikey)

      toast( "API Key created",{description: "You can now use this key in your requests." })}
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
      dispatch(regenerateApiKey({ userId: user?.userId ? user?.userId.toString() : '', oldkeyId: apiKey._id }))
      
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

   
/* const ShowUserUpdate = () => {
  return (
    <>
      {user && user.email ? (
        <Button onClick={() => { handleCreateKey() }} disabled={loading}>
          Create API Key
        </Button>
      ) : (
        <Sheet>
          <SheetTrigger asChild>
            <Button>Create Key</Button>
          </SheetTrigger>
            <EditUser />
        </Sheet>
      )}
    </>
  );
}; */
   useEffect(() => {
    console.log("API Key:", apikey)
    console.log("user:",  user?.userId)
    if(!loading && apikey) setApiKey(apikey)

   }, [apikey, loading, user])
    return <div className="grid grid-cols-1 gap-6 md:grid-cols-2 w-full">
    <div className="bg-primary-foreground p-4 rounded-lg min-w-0">
      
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
           /*  <ShowUserUpdate/> */
              <Button onClick={() => { handleCreateKey() }} disabled={loading}>
          Create API Key
        </Button>
          ) : (
            <>
            {apiKey.isActive ? (
              <>
                <Button onClick={()=>{handleRegenerateKey()}} variant="secondary" disabled={loading}>
                  <RefreshCcw className="w-4 h-4 mr-1" /> Regenerate
                </Button>
                <Button onClick={()=>{handleDeactivateKey()}} variant="destructive" disabled={loading}>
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
}

export default APIKeySection