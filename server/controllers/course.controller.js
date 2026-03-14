import { Course } from "../models/course.model.js";
import { Lecture } from "../models/lecture.model.js";
import {deleteMediaFromCloudinary, deleteVideo, uploadMedia} from "../utils/cloudinary.js"

export const createCousre = async (req, res) => {
  try {
    const { courseTitle, category } = req.body;
    if (!courseTitle || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const course = await Course.create({
      courseTitle,
      category,
      creator: req.id,
    });
    res.status(201).json(course);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
}

export const getPublishedCourse = async (_, res) => {
  try {
    const courses = await Course.find({ isPublished: true }).populate({path:"creator", select:"name photoUrl"});
    if(!courses){
      return res.status(404).json({
        message: "course not found"
      })
    };
    return res.status(200).json({
      courses
    })
  } catch (error) {
     console.log(error);
    return res.status(500).json({ message: "Failed to get published courses" });
  }
}

export const getAllCreatorCourses = async (req, res)=> {
  try {
      const userId = req.id;
      const courses = await Course.find({creator:userId});
      if(!courses){
        return res.status(404).json({
          course:[],
          message: "course not found"
        })
      };
      return res.status(200).json({
        courses
      })
  } catch (error) {
     console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
}

export const editCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const {courseTitle, subTitle, description, category, courseLevel, coursePrice} = req.body;
    const thumbnail = req.file;

    let course = await Course.findById(courseId);
    if(!course){
      return res.status(404).json({
        messgae: "Course not found!"
      })
    }
    let courseThumbnail;
    if(thumbnail){
      if(course.courseThumbnail){
        const publicId = course.courseThumbnail.split("/").pop().split(".")[0];
        await deleteMediaFromCloudinary(publicId);

      }
      //upload a thumbnail on cloudinary
      courseThumbnail = await uploadMedia(thumbnail.path)
    }

    const updateData = {courseTitle, subTitle, description, category, courseLevel, coursePrice, courseThumbnail: courseThumbnail?.secure_url};

    course = await Course.findByIdAndUpdate(courseId, updateData, {new:true});

    return res.status(200).json({
      course,
      message: "course updated successfully"
    })

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to create course"
    })
  }
}


export const getCourseById = async (req, res) => {
  try {
    const {courseId} = req.params;
    const course = await Course.findById(courseId);
    if(!course){
      return res.status(404).json({
        message: "Course not found!"
      })
    }
    return res.status(200).json({
      course
    })
  } catch (error) {
     console.log(error);
    return res.status(500).json({
      message: "Failed to get course by id"
    })
  }
}

export const createLecture = async (req, res) =>{
  try {
    const {lectureTitle} = req.body;
    const {courseId} = req.params;
    if(!lectureTitle || !courseId){
      return res.status(400).json({
        message: "Lecture title is required"
      })
    };
    //create a lecture
    const lecture = await Lecture.create({lectureTitle});

    const course = await Course.findById(courseId);
    if(course){
      course.lectures.push(lecture._id);
      await course.save();
    }
    return res.status(201).json({
      lecture,
      message: "Lecture created successfully."
    });
  } catch (error) {
     console.log(error);
    return res.status(500).json({
      message: "Failed to create lecture."
    })
  }
}

export const getLecture = async (req, res) => {
  try {
    const {courseId} = req.params;
    const course = await Course.findById(courseId).populate("lectures");
    if(!course){
      return res.status(404).json({
        message : "Course not found" 
      })
    }
    return res.status(200).json({
      lectures:course.lectures
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message : "Failed to get lecture."
    })
  }
}

export const editLecture = async (req, res) =>{
  try {
    const {lectureTitle, videoInfo, isPreviewFree } = req.body;
    const {courseId, lectureId} = req.params;
    const lecture = await Lecture.findById(lectureId);
    if(!lecture){
      return res.status(404).json({
        message: "Lecture not found!"
      })
    }
    //update lecture 
    if(lectureTitle) lecture.lectureTitle = lectureTitle;
    if(videoInfo?.videoUrl) lecture.videoUrl = videoInfo.videoUrl;
    if(videoInfo?.publicId) lecture.publicId = videoInfo.publicId;
     lecture.isPreviewFree = isPreviewFree;

    await lecture.save();

    //Ensure the course still has has the lecture id if it was not already headr
    const course = await Course.findById(courseId);
    if(course && !course.lectures.includes(lecture._id)){
      course.lectures.push(lecture._id);
      await course.save();
    };
    return res.status(200).json({
      lecture,
      message: "Lecture updated succussfully"
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to edit lectures"
    })
  }
}

export const removeLecture = async (req, res) =>{
  try {
    const {lectureId } = req.params;
    const lecture = await Lecture.findByIdAndDelete(lectureId);
    if(!lecture) {
      return res.status(404).json({
        message: "Lecture not found!"
      });
    }
    //delete the lecture from cloudinary as well
    if(lecture.publicId){
      await deleteVideo(lecture.publicId);
    }

    //remove the lecture reference from the associated course
    await Course.updateOne({
      lectures:lectureId}, 
    {$pull:{lectures:lectureId}}
  );
  return res.status(200).json({
    message: "Lecture removed successfully."
  })

  } catch (error) {
     console.log(error);
    return res.status(500).json({
      message: "Failed to get remove lectures"
    })
  }
}

export const getLectureById = async (req, res) =>{
  try {
    const {lectureId} = req.params;
    const lecture = await Lecture.findById(lectureId);
    if(!lecture) {
      return res.status(404).json({
        message: "Lecture not found!"
      });
    }
    return res.status(200).json({
      lecture
    })
  } catch (error) {
     console.log(error);
    return res.status(500).json({
      message: "Failed to get lecture By id"
    })
  }
}


//publich unpublish course login
export const togglePublishCourse = async (req, res) =>{
  try {
    const {courseId} = req.params;
    const {publish} = req.query; //true or false
    const course = await Course.findById(courseId);
     if(!course) {
      return res.status(404).json({
        message: "Course not found!"
      });
    }
    //publish status based on the query parameter
    course.isPublished = publish === "true";
    await course.save();

    const statusMassage = course.isPublished ? "Published" : "Unpublished";
    return res.status(200).json({
      message:`Course si ${statusMassage}`
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message:"Failed to update status"
    })
  }
}