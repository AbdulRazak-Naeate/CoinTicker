"use client"
import { ScrollArea } from './ui/scroll-area'
import { Card } from './ui/card'
import { Checkbox } from './ui/checkbox'
import { Calendar } from './ui/calendar'
import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { CalendarIcon } from 'lucide-react'
import { Button } from './ui/button'
import { format } from 'date-fns'

const TodoList = () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
    const [open, setOpen] = React.useState(false)
  return (
    <div>   

<Popover  open={open} onOpenChange={setOpen} >
    <h1 className='text-lg font-medium mb-6'>Todo List</h1>
  <PopoverTrigger asChild>
   <Button className='w-full'>
   <CalendarIcon/>
   {date ? format(date,'PPP'): <span className='text-muted-foreground'>Pick a Date</span>}
   </Button>
  </PopoverTrigger>
  <PopoverContent className='p-0 w-auto'>
  <Calendar
    mode="single"
    selected={date}
    onSelect={(date)=> {
        setDate(date)
        setOpen(false)

    }}
  />
  </PopoverContent>
</Popover>


        
        {/* LIST */}
      <ScrollArea className="max-h-[400px] mt-4 overflow-y-auto">
        <div className='flex flex-col gap-4'>
        {/* LIST ITEM */}
         <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1' checked/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>

          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1'/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>

          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1'/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>

          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1' checked/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>

          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1' checked/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>

          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1'/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>
          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1'/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>

          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1'/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>
          {/* LIST ITEM */}
          <Card className='p-4'>
            <div className='flex items-center gap-4'>
            <Checkbox id='item1'/>
            <label htmlFor='item1' className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet consectetur adipisicing elit </label>
            </div>
         </Card>
         </div>
       </ScrollArea>
    </div>
  )
}

export default TodoList
