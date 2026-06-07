import Course from "../models/courseModel.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const toNumber = (v, def = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : def;
};

const parseJSONSafe = (v) => {
  if (typeof v !== "string") return null;
  try { return JSON.parse(v); } catch { return null; }
};

const makeImageAbsolute = (rawImage, req) => {
  if (!rawImage) return "";
  const image = String(rawImage);
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  if (image.startsWith("/")) return `${req.protocol}://${req.get("host")}${image}`;
  if (image.startsWith("uploads/")) return `${req.protocol}://${req.get("host")}/${image}`;
  return `${req.protocol}://${req.get("host")}/uploads/${image}`;
};

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `course-${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

// GET /api/course  (admin: all courses)
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    return res.json({ success: true, courses });
  } catch (err) {
    console.error("getCourses:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /api/course/public  (frontend: all courses with absolute image URLs)
export const getPublicCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 }).lean();
    const mapped = courses.map((c) => ({
      ...c,
      image: makeImageAbsolute(c.image, req),
    }));
    return res.json({ success: true, courses: mapped });
  } catch (err) {
    console.error("getPublicCourses:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /api/course/:id
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).lean();
    if (!course) return res.status(404).json({ success: false, message: "Course not found" });
    course.image = makeImageAbsolute(course.image, req);
    return res.json({ success: true, course });
  } catch (err) {
    console.error("getCourseById:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/course  (admin: create course)
export const createCourse = async (req, res) => {
  try {
    const body = req.body || {};
    const imagePath = req.file ? `/uploads/${req.file.filename}` : (body.image || "");

    const priceParsed = parseJSONSafe(body.price) ?? (body.price || {});
    const price = {
      original: toNumber(priceParsed.original ?? body["price.original"] ?? 0),
      sale: toNumber(priceParsed.sale ?? body["price.sale"] ?? 0),
    };

    let lectures = parseJSONSafe(body.lectures) ?? body.lectures ?? [];
    if (!Array.isArray(lectures)) lectures = [];

    lectures = lectures.map((lec) => {
      const lecture = { ...lec };
      lecture.duration = lecture.duration || {};
      lecture.duration.hours = toNumber(lecture.duration.hours);
      lecture.duration.minutes = toNumber(lecture.duration.minutes);
      lecture.chapters = Array.isArray(lecture.chapters) ? lecture.chapters : [];
      lecture.chapters = lecture.chapters.map((ch) => ({
        ...ch,
        duration: {
          hours: toNumber(ch.duration?.hours),
          minutes: toNumber(ch.duration?.minutes),
        },
        totalMinutes: toNumber(ch.totalMinutes, 0),
        videoUrl: ch.videoUrl || "",
        name: ch.name || "",
        topic: ch.topic || "",
      }));
      return {
        ...lecture,
        title: lecture.title || "Untitled lecture",
        totalMinutes: toNumber(lecture.totalMinutes, 0),
      };
    });

    const courseObj = {
      name: body.name || "",
      teacher: body.teacher || "",
      image: imagePath,
      rating: toNumber(body.rating, 0),
      pricingType: body.pricingType || "free",
      price,
      overview: body.overview || body.description || "",
      totalDuration:
        parseJSONSafe(body.totalDuration) ??
        { hours: toNumber(body["totalDuration.hours"]), minutes: toNumber(body["totalDuration.minutes"]) },
      totalLectures: toNumber(body.totalLectures, lectures.length),
      lectures,
      courseType: body.courseType || "regular",
      category: body.category || null,
      createdBy: body.createdBy || null,
    };

    const course = new Course(courseObj);
    await course.save();
    return res.status(201).json({ success: true, course });
  } catch (err) {
    console.error("createCourse:", err);
    if (err.name === "ValidationError") {
      return res.status(400).json({ success: false, message: err.message });
    }
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/course/:id
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: "Course not found" });
    return res.json({ success: true, message: "Course deleted" });
  } catch (err) {
    console.error("deleteCourse:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/course/:id/rate  (authenticated user rates a course)
export const rateCourse = async (req, res) => {
  try {
    const { userId } = req.auth || {};
    if (!userId) return res.status(401).json({ success: false, message: "Authentication required" });

    const { rating, comment } = req.body;
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: "Rating must be between 1 and 5" });
    }

    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: "Course not found" });

    const idx = (course.ratings || []).findIndex((r) => String(r.userId) === String(userId));

    if (idx >= 0) {
      course.ratings[idx].rating = rating;
      if (typeof comment === "string" && comment.trim().length) {
        course.ratings[idx].comment = comment.trim();
      }
      course.ratings[idx].updatedAt = new Date();
    } else {
      course.ratings.push({
        userId,
        rating,
        comment: typeof comment === "string" ? comment.trim() : "",
      });
    }

    const ratingsArr = course.ratings || [];
    const totalRatings = ratingsArr.length;
    const sum = ratingsArr.reduce((s, r) => s + (Number(r.rating) || 0), 0);
    course.avgRating = totalRatings === 0 ? 0 : Number((sum / totalRatings).toFixed(2));
    course.totalRatings = totalRatings;

    await course.save();
    return res.json({ success: true, avgRating: course.avgRating, totalRatings: course.totalRatings });
  } catch (err) {
    console.error("rateCourse error:", err);
    if (err.name === "ValidationError") {
      return res.status(400).json({ success: false, message: err.message });
    }
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
