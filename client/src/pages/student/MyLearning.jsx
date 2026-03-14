import React from 'react'
import { Course } from './Course';

export const MyLearning = () => {
  const isLoading = false;
  const myLearningCourse = [];
  return (
    <div className='max-w-6xl mx-auto my-10 px-4 md:px-0'>
      <h1 className='text-3xl font-bold mb-6'>My Learning</h1>
      <div className='my-5'>
        {
          isLoading ? (
            <MyLearningSkeleton /> 
          ) : myLearningCourse.length === 0  ? (<p>You are not enrolled in any course.</p>) :
         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'> 
         { myLearningCourse.map((course, index)=> <Course key={index} course={course} />)}
        </div>
        }
      </div>
    </div>
  )
}


const MyLearningSkeleton = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
      {[...Array(3)].map((_, index) => (
        <div
        key={index}
        className='bg-gray-300 dark:bg-gray-700 rounded-lg h-40 shadow-md animate-pulse'
        ></div>
      ))}
    </div>
  );
};

