'use client';

import { formatDistanceToNow } from "date-fns";
import { CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { IUser } from "../models/User";



export default function UserProfile({ user }: { user: IUser }) {
  if (!user) {
    return null;
  }
  return (
    <div className="max-w-xl mx-auto mt-8 shadow-lg p-4 " >
      <div className="flex flex-col space-x-4 p-2 mb-2" >
        <CardTitle className="text-2xl font-bold">{user.username}</CardTitle>
        <p className="text-sm text-muted-foreground">{user.email}</p>
      </div>

      <Separator />
      
      <div className="space-y-4 mt-2">
        <div className="flex items-center justify-between">
          <Label>Subscription</Label>
          <Badge variant={
            user.subscriptionPlan === "pro" ? "secondary" :
            user.subscriptionPlan === "enterprise" ? "destructive" : "outline"
          }>
            {user.subscriptionPlan.toUpperCase()}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <Label>Status</Label>
          <Badge variant={user.isActive ? "default" : "outline"}>
            {user.isActive ? "Active" : "Inactive"}
          </Badge>
        </div>

      {/*   <div className="flex items-center justify-between">
          <Label>API Requests Today</Label>
          <span>{user.dailyRequestCount}</span>
        </div> */}

       {/*  <div className="flex items-center justify-between">
          <Label>Last Request</Label>
          <span>
            {user.lastRequestDate
              ? formatDistanceToNow(new Date(user.lastRequestDate), { addSuffix: true })
              : "Never"}
          </span>
        </div> */}

        <div className="flex items-center justify-between">
          <Label>Joined</Label>
          <span>
            {user.createdAt
              ? formatDistanceToNow(new Date(user.createdAt), { addSuffix: true })
              : "Unknown"}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <Label>Last Updated</Label>
          <span>
            {user.updatedAt
              ? formatDistanceToNow(new Date(user.updatedAt), { addSuffix: true })
              : "Unknown"}
          </span>
        </div>
      </div>
    </div>
  );
}
