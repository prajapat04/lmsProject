import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import React from 'react'
import { Link } from 'react-router-dom'

export const Course = ({course}) => {
  return (
    <Link to={`course-detail/${course._id}`}>
    <Card className={'overflow-hidden rounded-lg dark:bg-gray-800 bg-white shadow-lg hover:shadow-2xl transfrom hover:scale-105 transition-all duration-300'}>
     <div className='relative'>
       <img className='w-full h-36 object-cover rounded-t-lg' src={course.thumbnail}  alt='Course'/>
     </div>
     <CardContent>
      <h1 className='hover:underline font-bold text-lg truncate'>{course.courseTitle}</h1>
      <div className='flex items-center justify-between'>
      <div className='flex items-center gap-3'>
         <img
                  src={course.creator?.photoUrl || "https://i.pravatar.cc/40"}
                  alt="Profile"
                  className="w-8 h-8 object-cover rounded-full"
                />
                <h1 className='font-medium text-sm'>{course.creator?.name}</h1>
      </div>
      <Badge className={'bg-blue-600 text-white font-semibold py-1 rounded-full hover:bg-blue-700 transition-colors duration-300'}>
        {course.courseLevel}
      </Badge>
      </div>
      <div className='text-lg font-bold'>
        <span>₹{course.coursePrice}</span>
      </div>
     </CardContent>
    </Card>
    </Link>
  )
}
