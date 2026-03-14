import RichTextEditor from '@/components/RichTextEditor';
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEditCourseMutation, useGetCourseByIdQuery, usePublishCourseMutation } from '@/features/api/courseApi';
import { Loader, Loader2 } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';

export const CourseTab = () => {
  const [input, setInput] = useState({
    courseTitle: "",
    subTitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });
  
  const [previewThumbnail, setPreviewThumbnail] = useState("");
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;
  const {data:courseByIdData, isLoading:courseByIdLoading, refetch} = useGetCourseByIdQuery(courseId);

  const [publishCourse, {}] = usePublishCourseMutation();
  
  useEffect(()=> {
    if(courseByIdData?.course){
      const course = courseByIdData?.course;
      setInput({
         courseTitle: course.courseTitle,
    subTitle: course.subTitle,
    description: course.description,
    category: course.category,
    courseLevel: course.courseLevel,
    coursePrice: course.coursePrice,
    courseThumbnail: "",
      });
      setPreviewThumbnail(course.thumbnail?.url || "");
    }
  }, [courseByIdData]);

  

  const [editCourse, {data, isLoading, error, isSuccess}] = useEditCourseMutation();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value })
  }

  const selectCategory = (value) =>{
    setInput({...input, category:value});
  }

  const selectCourseLevel = (value) =>{
    setInput({...input, courseLevel:value});
  }

  //get file
  const selectThumbnail = (e)=> {
    const file = e.target.files?.[0];
    if(file){
      setInput({...input, courseThumbnail:file});
      const fileReader = new FileReader();
      fileReader.onloadend = ()=> setPreviewThumbnail(fileReader.result);
      fileReader.readAsDataURL(file);
    }
  }

const updateCourseHandler = async () => {
  try {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subTitle", input.subTitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);

    if (input.courseThumbnail instanceof File) {
      formData.append("courseThumbnail", input.courseThumbnail);
    }

    await editCourse({ formData, courseId }).unwrap();
    toast.success("Course updated successfully!");
  } catch (err) {
    console.error(err);
    toast.error(err?.data?.message || "Failed to update course");
  }
};

const publishStatusHandler = async (action) => {
  try {
    const res = await publishCourse({ courseId, query: action }).unwrap(); // ✅ unwrap gives raw backend data
    refetch();
    toast.success(res.message || "Course publish status updated!");
  } catch (error) {
    console.error(error);
    toast.error(error?.data?.message || "Failed to update publish status");
  }
};

  useEffect(()=> {
    if(isSuccess){
      toast.success(data.message || "Course updated." );
    }
    if(error){
      toast.error(error.data.message || "Failed to update course");
    }
  },[isSuccess, error]);

  if(courseByIdLoading)  return <Loader2 className='h-4 w-4 animate-spin'>Please wait...</Loader2>


  return (
    <Card>
      <CardHeader className='flex flex-row justify-between p-8'>
        <div>
          <CardTitle>Basic Course Information</CardTitle>
          <CardDescription>
            Make changes to your courses here. Click save when you're done.
          </CardDescription>
        </div>
        <div className='flex gap-2'>
          <Button disabled={courseByIdData?.course.lectures.length === 0} variant='outline' onClick={()=> publishStatusHandler(courseByIdData?.course.isPublished ? "false" : "true")}>
            {
             courseByIdData?.course.isPublished ? "Unpublished" : "Publish"
            }
          </Button>
          <Button className='bg-black text-white px-4 py-2'>Remove Course</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className='space-y-4 mt-5'>
          <div>
            <Label>Course Title</Label>
            <Input type="text" name="courseTitle" value={input.courseTitle} onChange={changeEventHandler} placeholder="Ex. FullStack developer" />
          </div>
        </div>
        <div className='space-y-4 mt-5'>
          <div>
            <Label>SubTitle</Label>
            <Input type="text" name="subTitle" value={input.subTitle} onChange={changeEventHandler} placeholder="Ex. Become a FullStack developer from zero t hero in two months" />
          </div>
        </div>
        <div className='space-y-4 mt-5'>
          <div>
            <Label>Description</Label>
            <RichTextEditor input={input} setInput={setInput} />
          </div>
          <div className='flex items-center gap-5'>
            <div>
              <Label>Category</Label>
                <Select  value={input.courseLevel} onValueChange={selectCourseLevel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="bg-white border-none">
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
            <div>
              <Label>Course Level</Label>
                  <Select onValueChange={selectCourseLevel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a course level" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="bg-white border-none">
                <SelectLabel>Course Level</SelectLabel>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Advance">Advance</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
            </div>
            <div>
              <Label>Price in (INR)</Label>
              <Input type="number" name="coursePrice" value={input.coursePrice} onChange={changeEventHandler} placeholder="199" className="w-fit" />
            </div>
          </div>
            <div>
              <Label>Course Thumbnail</Label>
              <Input type="file" onChange={selectThumbnail} accept="image/*" className="w-fit" />
              {
               previewThumbnail && (
                <img src={previewThumbnail} alt="Course Thumbnail" className='w-64 my-2' />
               )
              }
            </div>
            <div>
              <Button variant="outline" disabled={isLoading} onClick={()=> navigate('/admin/course')}>Cancel</Button>
              <Button disabled={isLoading} onClick={updateCourseHandler} className="bg-black text-white px-4 py-2">
                {
                  isLoading ? (
                    <>
                    <Loader2 className='mr-2 h-4 w-4 animate-spin' /> 
                    Please wait...
                    </>
                  ) : "Save"
                }
              </Button>
            </div>
        </div>
      </CardContent>
    </Card>
  )
}
