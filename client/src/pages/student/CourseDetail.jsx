import { BuyCourseButton } from '@/components/ui/BuyCourseButton'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { BadgeInfo, Lock, PlayCircle } from 'lucide-react'
import React from 'react'

export const CourseDetail = () => {
  const purchasedCourse = false;
  return (
    <div>
      <div className='bg-[#2D2F31] text-white'>
      <div className='max-w-7xl mx-auto py-8 px-4 md:px-8 flex flex-col gap-2'>
        <h1 className='font-bold text-2xl md:text-3xl'>Course Title</h1>
        <p className='text-base md:text-lg'>Course Sub-title</p>
        <p>Created By{" "} <span className='text-[#c0c4fc] underline italic'>Amit MERN Stack</span></p>
        <div className='flex items-center gap-2 text-sm'>
          <BadgeInfo size={16} />
          <p>Last Updated 11-11-2025</p>
        </div>
        <p>Students enrolled: 10</p>
      </div>
      </div>
      <div className='max-w-7xl mx-auto my-5 px-4 md:px-8 flex flex-col lg:flex-row justify-between'>
        <div className='w-full lg:w-1/2 space-y-5'>
            <h1 className='font-bold text-xl md:text-2xl'>Description</h1>
            <p className='text-sm'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
                <CardDescription>4 lectures</CardDescription>
              </CardHeader>
              <CardContent className='space-y-3'>
                {[1,2,3].map((_, idx) =>(
                  <div key={idx} className='flex items-center gap-3 text-sm'>
                    <span>
                      {
                        true ? (<PlayCircle size={14} />): <Lock size={14} />
                      }
                    </span>
                    <p>Lecture title</p>
                  </div>
                ))}
              </CardContent>
            </Card>
        </div>
        <div className='w-full lg:w-1/3 h-fit p-5 border border-gray-300 rounded-lg shadow-md'>
           <Card>
            <CardContent>
              <div className='w-full aspect-video mb-4'>
                Video aayega yaha pe
              </div>
              <h1>Lecture title</h1>
              <Separator className="my-2" />
          <h1 className='font-bold text-lg mb-4'>Price: ₹</h1>   
            </CardContent>
            <CardFooter>
              {
                purchasedCourse ? (
                    <button className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors duration-300 cursor-pointer'>
            Continue Course
          </button>
                ) : <BuyCourseButton />
              }    
          
            </CardFooter>
           </Card>
        </div>
      </div>
    </div>
  )
}
