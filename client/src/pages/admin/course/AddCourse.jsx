import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCreateCourseMutation } from '@/features/api/courseApi'
import { Loader2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

export const AddCourse = () => {
  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const [createCourse, {data, error, isSuccess, isLoading}] = useCreateCourseMutation();
  
  const getSelectedCategory = (value) => {
    setCategory(value);
  }
  const createCourseHandler = async () =>{
   await createCourse({courseTitle, category})
  };

  useEffect(()=> {
    if (isSuccess) {
      toast.success(data?.message || "Course created.");
      navigate("/admin/course")
    }
  },[isSuccess, error])


  return (
    <div className='flex-1 mx-10'>
      <div className='mb-4'>
        <h1 className='text-3xl font-semibold'>Add Course</h1>
        <p className='text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi est non error optio? Labore temporibus consequuntur</p>
      </div>
      <div className='space-y-4'>
        <div>
          <Label className={"mb-2"}>Title</Label>
          <Input type="text" value={courseTitle} 
          onChange={(e)=> setCourseTitle(e.target.value)}
          name="courseTitle" placeholder="Your Course Name" />
        </div>
        <div>
          <Label className={"mb-2"}>Category</Label>
          <Select onValueChange={getSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Category</SelectLabel>
                <SelectItem value="Next JS">Next JS</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Frontend Development">Frontend Development</SelectItem>
                <SelectItem value="grapes">Fullstack Development</SelectItem>
                <SelectItem value="Fullstack Development">MERN Stack Development</SelectItem>
                <SelectItem value="javaScript">javaScript</SelectItem>
                <SelectItem value="Python">Python</SelectItem>
                <SelectItem value="Docker">Docker</SelectItem>
                <SelectItem value="MongoDB">MongoDB</SelectItem>
                <SelectItem value="HTML">HTML</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className='flex items-center gap-2'>
          <Button variant="outline" onClick={()=> navigate("/admin/course")}>Back</Button>
          <Button className={"bg-black text-white px-4 py-2 cursor-pointer"} disabled={isLoading} onClick={createCourseHandler}>
            {
              isLoading ? (
                <>
                <Loader2  className='mr-2 h-4 w-3 animate-spin' />
                Please wait...
                </>
              ) : "Create"
            }
          </Button>
        </div>
      </div>

    </div>
  )
}
