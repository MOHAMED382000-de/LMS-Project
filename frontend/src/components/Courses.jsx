import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Star, User, SmilePlus, X, ChevronDown } from "lucide-react";
import { toast, Slide } from "react-toastify";
import { coursePageStyles, coursePageCustomStyles } from "../assets/dummyStyles";
import { coursesData } from "../assets/dummyHdata";

const StarIcon = ({ filled, className }) => (
  <Star size={14} fill={filled ? "currentColor" : "none"} stroke="currentColor" className={className} />
);

const UserIcon = () => <User size={14} className="text-blue-500" />;

const isCourseFree = (course) => course.isFree || !course.price || course.price === 0;

const CoursePage = () => {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState(() => {
    try {
      const raw = localStorage.getItem("userCourseRatings");
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const VISIBLE_COUNT = 8;

  const filteredCourses = coursesData.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.teacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const visibleCourses = showAll ? filteredCourses : filteredCourses.slice(0, VISIBLE_COUNT);
  const remainingCount = Math.max(0, filteredCourses.length - VISIBLE_COUNT);

  const openCourse = (id) => navigate(`/course/${id}`);

  const handleRating = (courseId, star, e) => {
    e.stopPropagation();
    const updated = { ...ratings, [courseId]: star };
    setRatings(updated);
    try { localStorage.setItem("userCourseRatings", JSON.stringify(updated)); } catch {}
  };

  const getPriceDisplay = (course) => {
    if (isCourseFree(course)) return "Free";
    if (course.price?.sale != null) {
      return {
        current: `₹${course.price.sale}`,
        original: course.price.original > course.price.sale ? `₹${course.price.original}` : null,
      };
    }
    if (course.price?.original != null) return { current: `₹${course.price.original}`, original: null };
    return "Free";
  };

  return (
    <div className={coursePageStyles.pageContainer}>
      <style>{coursePageCustomStyles}</style>

      <div className={coursePageStyles.headerContainer}>
        <h1 className={coursePageStyles.headerTitle}>All Courses</h1>
        <p className={coursePageStyles.headerSubtitle}>Explore our wide range of courses</p>

        <div className={coursePageStyles.searchContainer}>
          <div className={coursePageStyles.searchInputContainer}>
            <div className={coursePageStyles.searchIconContainer}>
              <Search className={coursePageStyles.searchIcon} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowAll(false); }}
              placeholder="Search courses or instructors..."
              className={coursePageStyles.searchInput}
            />
            {searchQuery && (
              <button className={coursePageStyles.clearButton} onClick={() => setSearchQuery("")}>
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <p className={coursePageStyles.resultsCount}>
          {filteredCourses.length} course{filteredCourses.length !== 1 ? "s" : ""} found
        </p>
      </div>

      <div className={coursePageStyles.coursesGrid}>
        {filteredCourses.length === 0 ? (
          <div className={coursePageStyles.noCoursesContainer}>
            <SmilePlus className={coursePageStyles.noCoursesIcon} />
            <h3 className={coursePageStyles.noCoursesTitle}>No courses found</h3>
            <button onClick={() => { setSearchQuery(""); setShowAll(false); }} className={coursePageStyles.noCoursesButton}>
              Show All Courses
            </button>
          </div>
        ) : (
          <>
            <div className={coursePageStyles.coursesGridContainer}>
              {visibleCourses.map((course, index) => {
                const userRating = ratings[course.id] || 0;
                const isFree = isCourseFree(course);
                const priceDisplay = getPriceDisplay(course);

                return (
                  <div
                    key={course.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => openCourse(course.id)}
                    onKeyDown={(e) => { if (e.key === "Enter") openCourse(course.id); }}
                    className={coursePageStyles.courseCard}
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <div className={coursePageStyles.courseCardInner}>
                      <div className={coursePageStyles.courseCardContent}>
                        <div className={coursePageStyles.courseImageContainer}>
                          <img src={course.image} alt={course.name} className={coursePageStyles.courseImage} />
                        </div>
                        <div className={coursePageStyles.courseInfo}>
                          <h3 className={coursePageStyles.courseName}>{course.name}</h3>
                          <div className={coursePageStyles.teacherContainer}>
                            <UserIcon />
                            <span className={coursePageStyles.teacherName}>{course.teacher}</span>
                          </div>
                          <div className={coursePageStyles.ratingContainer}>
                            <div className={coursePageStyles.ratingStars}>
                              <div className={coursePageStyles.ratingStarsInner}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    onClick={(e) => handleRating(course.id, star, e)}
                                    className={coursePageStyles.ratingStarButton}
                                  >
                                    <StarIcon filled={star <= userRating} className={star <= userRating ? "text-yellow-400" : "text-gray-300"} />
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className={coursePageStyles.priceContainer}>
                            <div className="flex items-center space-x-2">
                              {isFree ? (
                                <span className={coursePageStyles.priceFree}>Free</span>
                              ) : (
                                <>
                                  <span className={coursePageStyles.priceCurrent}>
                                    {typeof priceDisplay === "object" ? priceDisplay.current : priceDisplay}
                                  </span>
                                  {typeof priceDisplay === "object" && priceDisplay.original && (
                                    <span className={coursePageStyles.priceOriginal}>{priceDisplay.original}</span>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {!showAll && remainingCount > 0 && (
              <div className={coursePageStyles.showMoreContainer}>
                <button onClick={() => setShowAll(true)} className={coursePageStyles.showMoreButton}>
                  <ChevronDown size={18} />
                  <span className={coursePageStyles.showMoreText}>Show {remainingCount} more courses</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CoursePage;
