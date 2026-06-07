import express from "express";
import {
  getCourses,
  getPublicCourses,
  getCourseById,
  createCourse,
  deleteCourse,
  rateCourse,
  upload,
} from "../controllers/courseController.js";

const router = express.Router();

router.get("/public", getPublicCourses);
router.get("/", getCourses);
router.get("/:id", getCourseById);
router.post("/", upload.single("image"), createCourse);
router.delete("/:id", deleteCourse);
router.post("/:id/rate", rateCourse);

export default router;
