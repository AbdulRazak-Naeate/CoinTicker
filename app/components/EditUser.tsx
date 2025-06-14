"use client"
import React from 'react'
import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from './ui/form'
import { Input } from './ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "./ui/select"
import { Button } from './ui/button'
import { ScrollArea } from './ui/scroll-area'
const formSchema = z.object({
    username: z.string().min(2,{message: "Username must be at least 2 characters!"}).max(50),
    email: z.string().email({message: "Invalid email address!"}).max(50),
    phone: z.string().min(10,{message: "Phone number must be at least 10 characters!"}).max(50),
    location: z.string().min(2,{message: "Location must be at least 2 characters!"}).max(50),
    role: z.enum(["admin","user"],{required_error: "Please select a role"}), 

  })
const EditUser = () => {
    // 1. Define your form.
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          username: "Abdul Razak",
          email: "abdulrazak@example.com",
          phone: "0547738991",
          location: "Tamale",
          role: "admin"
        },
      });

  return (
       <SheetContent>
            <SheetHeader>
            <SheetTitle className='mb-4'>Eidt User</SheetTitle>
            <SheetDescription asChild>
              <ScrollArea className="h-[500px]">

              <Form {...form}>
                <form className='space-y-8'>
                 <FormField control={form.control} name="username"  render={({ field }) => (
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
                  />{/* @Technical0814_ */}

                    <FormField control={form.control} name="email"  render={({ field }) => (
                    <FormItem>
                    <FormLabel>Eamil</FormLabel>
                    <FormControl>
                        <Input  {...field} />
                    </FormControl>
                    <FormDescription>
                        Only admin can see your email.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                 )}
                  />

                <FormField control={form.control} name="phone"  render={({ field }) => (
                    <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                        <Input  {...field} />
                    </FormControl>
                    <FormDescription>
                        Only admin can see your email.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                 )}
                  />

            <FormField control={form.control} name="location"  render={({ field }) => (
                    <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                        <Input  {...field} />
                    </FormControl>
                    <FormDescription>
                        This is a public information.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                 )}
                  />

                  
            <FormField control={form.control} name="role"  render={({ }) => (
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
                  />
                   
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
