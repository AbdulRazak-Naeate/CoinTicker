import React from 'react'
import Image from 'next/image'
import { Badge } from './ui/badge'
import { Card, CardContent, CardFooter, CardTitle } from './ui/card'

const popularContent = [
    {
        id: 1,
        title: 'JavasScript Tutorial',
        badge: 'Coding',
        count: 1000,
        image: 'https://cdn.pixabay.com/photo/2024/12/28/09/21/ai-generated-9295636_1280.png'
    },
    {
        id: 2,
        title: 'Tech Trends 2025',
        badge: 'Tech',
        count: 500,
        image: 'https://cdn.pixabay.com/photo/2024/01/04/12/04/ai-generated-8487278_1280.png'
    },
    {
        id: 3,
        title: 'Future of AI',
        badge: 'AI',
        count: 200,
        image: 'https://cdn.pixabay.com/photo/2024/01/29/22/47/ai-generated-8540920_1280.jpg'
    }, 
    {
        id: 4,
        title: 'Web Development',
        badge: 'Web',
        count: 800,
        image:'https://cdn.pixabay.com/photo/2024/04/01/13/21/ai-generated-8668923_1280.jpg'
    },
    {
        id: 5,
        title: 'Data Science',
        badge: 'Data',
        count: 600,
        image: 'https://cdn.pixabay.com/photo/2024/12/28/09/21/ai-generated-9295636_1280.png'
    },
    {
        id: 6,
        title: 'Machine Learning',
        badge: 'ML',
        count: 700,
        image: 'https://cdn.pixabay.com/photo/2024/04/01/13/21/ai-generated-8668923_1280.jpg'
    }
    
]

const latestTransactions = [
    {
        id: 1,
        title: 'Subscription Renewal',
        badge: 'Abdullah',
        image: 'https://cdn.pixabay.com/photo/2024/12/28/09/21/ai-generated-9295636_1280.png',
        count: 1209
    },
    {
        id: 2,
        title: 'New User Signups',
        badge: 'Ali',
        image: 'https://cdn.pixabay.com/photo/2024/04/01/13/21/ai-generated-8668923_1280.jpg',
        count: 300
    },
    {
        id: 3,
        title: 'Product Launch',
        badge: 'Sara',
        image: 'https://cdn.pixabay.com/photo/2024/04/01/13/21/ai-generated-8668923_1280.jpg',
        count: 50
    }, 
    {
        id: 4,
        title: 'Marketing Campaign',
        badge: 'John',
        image: 'https://cdn.pixabay.com/photo/2024/04/01/13/21/ai-generated-8668923_1280.jpg',
        count: 1000
    },
    {
        id: 5,
        title: 'Sales Report',
        badge: 'Jane',
        image: 'https://cdn.pixabay.com/photo/2024/04/01/13/21/ai-generated-8668923_1280.jpg',
        count: 500
    },
    {
        id: 6,
        title: 'Customer Feedback',
        badge: 'Mike',
        image:'https://cdn.pixabay.com/photo/2024/04/01/13/21/ai-generated-8668923_1280.jpg',
        count: 200
    }   



    
   
]

    
function CardList({title}: {title: string}) {
    const list = title === 'Popular Content' ? popularContent : latestTransactions

  
    return (
        <div className=''>
            <h1 className='text-lg font-medium mb-6'>{title}</h1>
            <div className='flex flex-col gap-2'>
                {list.map((item) => (
                    <Card key={item.id} className='flex-row items-center justify-between gap-4 p-4' >
                        <div className='w-12 h-12 rounded-sm relative overflow-hidden'>
                            <Image className='object-cover'
                             src={item.image} alt={item.title} fill />
                        </div>

                        <CardContent className='flex-1 p-0'>
                            <CardTitle className='text-sm font-medium
                            '>{item.title}</CardTitle>
                          <Badge variant="secondary">{item.badge }</Badge>
                        </CardContent>

                        <CardFooter className='p-0'>{item.count/1000}k</CardFooter>

                    </Card>
                   
                ))}

            </div>
        </div>
  )
}

export default CardList