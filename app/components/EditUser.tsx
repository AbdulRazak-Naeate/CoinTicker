"use client"
import React from 'react'
import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from './ui/form'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { ScrollArea } from './ui/scroll-area'

import { useAppDispatch, useAppSelector } from '../store/hooks'
import { updateUser } from '../store/piAuthSlice'

const EditUser = () => {
  const dispatch = useAppDispatch();
    const {user} = useAppSelector((state) => state.piAuth);

    async function onSubmit(values: z.infer<typeof formSchema>) {
        if (!user?.userId) {
            // Optionally handle the error, e.g. show a message or return early
            return;
        }
        const payload = {
            data: {
                userId: user.userId,
                email: values.email,
            }
        };
        dispatch(updateUser(payload));
    };
const formSchema = z.object({
   // username: z.string().min(2,{message: "Username must be at least 2 characters!"}).max(50),
    email: z.string().email({message: "Invalid email address!"}).max(50),
   // phone: z.string().min(10,{message: "Phone number must be at least 10 characters!"}).max(50),
   // location: z.string().min(2,{message: "Location must be at least 2 characters!"}).max(50),
    //role: z.enum(["admin","user"],{required_error: "Please select a role"}), 

  })
    // 1. Define your form.
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          //username: "Abdul Razak",
          email: user?.email,
          /* phone: "0547738991",
          location: "Tamale",
          role: "admin" */
        },
      });

  return (
       <SheetContent>
            <SheetHeader>
            <SheetTitle className='mb-4'>Edit User</SheetTitle>
            <SheetDescription asChild>
              <ScrollArea className="h-[500px]">

              <Form {...form}>
                <form onSubmit={form.handleSubmit((values) => onSubmit(values))} className='space-y-8'>
                {/*  <FormField control={form.control} name="username"  render={({ field }) => (
                    <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                        <Input {...field} />
                    </FormControl>
                    <FormDescription>
                        This is your public display name.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                 )}
                  /> */}{/* @Technical0814_ */}

                    <FormField control={form.control} name="email"  render={({ field }) => (
                    <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                        <Input  {...field} />
                    </FormControl>
                    <FormDescription>
                        get usage stats updates.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                 )}
                  />


                  
           {/*  <FormField control={form.control} name="role"  render={({ }) => (
                    <FormItem>
                    <FormLabel>Role</FormLabel>
                    <FormControl>
                    <Select>
                        <SelectTrigger >
                            <SelectValue placeholder="role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>                     
                            <SelectItem value="user">User</SelectItem>
                        </SelectContent>
                        </Select>

                    </FormControl>
                    <FormDescription>
                        This is a public information.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                 )}
                  /> */}
                   
                   <Button type='submit'>Submit</Button>
                    
                 </form>
                </Form>
              </ScrollArea>
                
            </SheetDescription>
            </SheetHeader>
            </SheetContent>
  )
}

export default EditUser
