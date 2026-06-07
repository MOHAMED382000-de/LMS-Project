import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Sparkles, ArrowRight } from "lucide-react";
import { toast, Slide } from "react-toastify";
import { homeCoursesStyles } from "../assets/dummyStyles";
import { coursesData } from "../assets/dummyHdata";

const HomeCourses = () => {
  const navigate = useNavigate();
  const [userRatings, setUserRatings] = useState(() => {
    try {
      const raw = localStorage.getItem("userCourseRatings");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [hoverRatings, setHoverRatings] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem("userCourseRatings", JSON.stringify(userRatings));
    } catch {}
  }, [userRatings]);

  const handleBrowseClick = () => navigate("/courses");

  const handleCourseClick = (id) => navigate(`/course/${id}`);

  const handleSetRating = (e, courseId, rating) => {
    e.stopPropagation();
    setUserRatings((prev) => ({ ...prev, [courseId]: rating }));
  };

  const renderInteractiveStars = (course) => {
    const userRating = userRatings[course.id] || 0;
    const hover = hoverRatings[course.id] || 0;
    const displayRating = hover || userRating;

    return (
      <div className={homeCoursesStyles.starsContainer}>
        <div
          className={homeCoursesStyles.interactiveStars}
          onClick={(e) => e.stopPropagation()}
        >
          {Array.from({ length: 5 }).map((_, i) => {
            const idx = i + 1;
            const filled = idx <= displayRating;
            return (
              <button
                key={i}
                onClick={(e) => handleSetRating(e, course.id, idx)}
                onMouseEnter={() =>
                  setHoverRatings((s) => ({ ...s, [course.id]: idx }))
                }
                onMouseLeave={() =>
                  setHoverRatings((s) => ({ ...s, [course.id]: 0 }))
                }
                className={`${homeCoursesStyles.starButton} ${
                  filled
                    ? homeCoursesStyles.starButtonActive
                    : homeCoursesStyles.starButtonInactive
                }`}
              >
                <Star size={16} fill={filled ? "currentColor" : "none"} stroke="currentColor" />
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={homeCoursesStyles.container}>
      <div className={homeCoursesStyles.mainContainer}>
        <div className={homeCoursesStyles.header}>
          <h1 className={homeCoursesStyles.title}>
            <Sparkles className={homeCoursesStyles.titleIcon} />
            Featured Courses
          </h1>
        </div>

        <div className={homeCoursesStyles.coursesGrid}>
          {coursesData.slice(0, 8).map((course) => (
            <div
              key={course.id}
              className={homeCoursesStyles.courseCard}
              onClick={() => handleCourseClick(course.id)}
            >
              <div className={homeCoursesStyles.imageContainer}>
                <img
                  src={course.image}
                  alt={course.name}
                  className={homeCoursesStyles.courseImage}
                />
              </div>

              <div className={homeCoursesStyles.courseInfo}>
                <h3 className={homeCoursesStyles.courseName}>{course.name}</h3>
                <p className={homeCoursesStyles.teacherInfo}>
                  <span className={homeCoursesStyles.teacherIcon}>👨‍🏫</span>
                  <span className={homeCoursesStyles.teacherName}>{course.teacher}</span>
                </p>

                {renderInteractiveStars(course)}

                <div className={homeCoursesStyles.pricingContainer}>
                  {course.isFree ? (
                    <span className={homeCoursesStyles.freePrice}>Free</span>
                  ) : (
                    <>
                      <span className={homeCoursesStyles.salePrice}>₹{course.price.sale}</span>
                      <span className={homeCoursesStyles.originalPrice}>₹{course.price.original}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={homeCoursesStyles.ctaContainer}>
          <div className={homeCoursesStyles.ctaWrapper}>
            <span
              aria-hidden="true"
              className={homeCoursesStyles.ctaGlow}
              style={{
                background: "conic-gradient(from 0deg, rgba(236,72,153,0.9), rgba(99,102,241,0.9), rgba(139,92,246,0.9), rgba(236,72,153,0.9))",
                filter: "blur(5px)",
                opacity: 0.8,
              }}
            />
            <button
              onClick={handleBrowseClick}
              className={homeCoursesStyles.ctaButton}
            >
              <span className={homeCoursesStyles.ctaText}>Browse All Courses</span>
              <ArrowRight className={homeCoursesStyles.ctaIcon} />
            </button>
          </div>
        </div>
      </div>
      <style>{homeCoursesStyles.animations}</style>
    </div>
  );
};

export default HomeCourses;
