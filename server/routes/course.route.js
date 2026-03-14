import express from 'express';
import isAuth from '../middlewares/isAuth.js';
import { createCousre, createLecture, editCourse, editLecture, getAllCreatorCourses, getCourseById, getLecture, getLectureById, getPublishedCourse, removeLecture, togglePublishCourse } from '../controllers/course.controller.js';
import upload from '../utils/multer.js';

const router = express.Router();

router.post("/", isAuth, createCousre);
router.get("/published-courses", isAuth, getPublishedCourse);
router.get("/", isAuth, getAllCreatorCourses);
router.put("/:courseId", isAuth, upload.single("courseThumbnail") ,editCourse);
router.get("/:courseId", isAuth, getCourseById);
router.post("/:courseId/lecture", isAuth, createLecture);
router.get("/:courseId/lecture", isAuth, getLecture);
router.post("/:courseId/lecture/:lectureId", isAuth, editLecture);
router.delete("/lecture/:lectureId", isAuth, removeLecture);
router.get("/lecture/:lectureId", isAuth, getLectureById);
router.patch("/:courseId", isAuth, togglePublishCourse);


export default router;