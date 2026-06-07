import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronDown, Clock, Play, CheckCircle, Circle, ArrowRight, Sparkles, Award, ArrowLeft, BookOpen, User } from "lucide-react";
import { courseDetailStyles } from "../assets/dummyStyles";
import { coursesData } from "../assets/dummyHdata";

const toEmbedUrl = (url) => {
  if (!url) return "";
  try {
    const t = String(url).trim();
    if (/\/embed\//.test(t)) return t;
    const watchMatch = t.match(/[?&]v=([^&#]+)/);
    if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
    const shortMatch = t.match(/youtu\.be\/([^?&#/]+)/);
    if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
    if (/drive\.google\.com/.test(t)) {
      const fileMatch = t.match(/\/file\/d\/([^/]+)/);
      if (fileMatch) return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
    }
    return t;
  } catch { return url; }
};

const fmtMinutes = (min) => {
  if (!min) return "0m";
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
};

const formatCurrency = (val) => `₹${val}`;

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const courseId = parseInt(id, 10);

  const course = coursesData.find((c) => c.id === courseId);
  const isCourseFree = course?.isFree || !course?.price;

  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [expandedLectures, setExpandedLectures] = useState(new Set());
  const [completedChapters, setCompletedChapters] = useState(new Set());
  const [selectedContent, setSelectedContent] = useState({ type: null, lectureId: null, chapterId: null });
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    if (toastMsg) {
      const t = setTimeout(() => setToastMsg(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toastMsg]);

  if (!course) {
    return (
      <div className={courseDetailStyles.notFoundContainer}>
        <div className={courseDetailStyles.notFoundContent}>
          <h2 className={courseDetailStyles.notFoundTitle}>Course not found</h2>
          <p className={courseDetailStyles.notFoundText}>The course you're looking for doesn't exist.</p>
          <button onClick={() => navigate("/courses")} className={courseDetailStyles.notFoundButton}>
            <ArrowLeft className="w-4 h-4" /> Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const originalPrice = course.price?.original ?? null;
  const salePrice = course.price?.sale ?? null;
  const hasDiscount = !isCourseFree && originalPrice != null && salePrice != null && salePrice < originalPrice;

  const totalMinutes = (course.lectures || []).reduce((sum, lec) => sum + (lec.durationMin || 0), 0);

  const selectedLecture = course.lectures?.find((l) => l.id === selectedContent.lectureId);
  const currentVideoContent = selectedContent.type === "chapter"
    ? selectedLecture?.chapters?.find((c) => c.id === selectedContent.chapterId)
    : selectedLecture;

  const onLectureHeaderClick = (lectureId) => {
    if (!isCourseFree && !isEnrolled) {
      setToastMsg({ message: "Please enroll to access content", type: "error" });
      return;
    }
    setExpandedLectures((prev) => {
      const next = new Set(prev);
      if (next.has(lectureId)) next.delete(lectureId);
      else next.add(lectureId);
      return next;
    });
  };

  const handleContentSelect = (lectureId, chapterId = null) => {
    if (!isCourseFree && !isEnrolled) {
      setToastMsg({ message: "Please enroll to access content", type: "error" });
      return;
    }
    setSelectedContent({ type: chapterId ? "chapter" : "lecture", lectureId, chapterId });
    setExpandedLectures((prev) => { const next = new Set(prev); next.add(lectureId); return next; });
  };

  const toggleChapterCompletion = (chapterId) => {
    setCompletedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const handleEnroll = () => {
    setIsEnrolling(true);
    setTimeout(() => { setIsEnrolled(true); setIsEnrolling(false); setToastMsg({ message: "Enrolled successfully!", type: "info" }); }, 1200);
  };

  const appendAutoplay = (url, canPlay) => {
    if (!url || !canPlay) return url;
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}autoplay=1`;
  };

  const currentEmbedUrl = currentVideoContent?.videoUrl ? toEmbedUrl(currentVideoContent.videoUrl) : null;
  const isDirectVideo = currentEmbedUrl ? /\.(mp4|webm|ogg)(\?.*)?$/i.test(currentEmbedUrl) : false;

  return (
    <div className={courseDetailStyles.container}>
      <style>{courseDetailStyles.animations}</style>

      {toastMsg && (
        <div className={`${courseDetailStyles.toast} ${toastMsg.type === "error" ? courseDetailStyles.toastError : courseDetailStyles.toastInfo}`}>
          <div className={courseDetailStyles.toastContent}>
            <span>{toastMsg.message}</span>
            <button onClick={() => setToastMsg(null)} className={courseDetailStyles.toastClose}>✕</button>
          </div>
        </div>
      )}

      <div className={courseDetailStyles.mainContainer}>
        <button onClick={() => navigate("/courses")} className={courseDetailStyles.backButton}>
          <ArrowLeft className={courseDetailStyles.backIcon} />
          <span className={courseDetailStyles.backText}>Back to Courses</span>
        </button>

        {/* Header */}
        <div className={courseDetailStyles.header}>
          <div className={courseDetailStyles.badge}>
            <Sparkles className={courseDetailStyles.badgeIcon} />
            <span className={courseDetailStyles.badgeText}>
              {isCourseFree ? "Free Course" : "Premium Course"}
            </span>
          </div>
          <h1 className={courseDetailStyles.title}>{course.name}</h1>

          <div className={courseDetailStyles.overviewContainer}>
            <div className={courseDetailStyles.overview}>
              <div className={courseDetailStyles.overviewHeader}>
                <BookOpen className={courseDetailStyles.overviewIcon} />
                <h3 className={courseDetailStyles.overviewTitle}>Course Overview</h3>
              </div>
              <p className={courseDetailStyles.overviewText}>{course.overview}</p>
            </div>
          </div>

          <div className={courseDetailStyles.statsContainer}>
            <div className={courseDetailStyles.statItem}>
              <Clock className={courseDetailStyles.statIcon} />
              <span className={courseDetailStyles.statText}>{fmtMinutes(totalMinutes)}</span>
            </div>
            <div className={courseDetailStyles.statItem}>
              <BookOpen className={courseDetailStyles.statIcon} />
              <span className={courseDetailStyles.statText}>{course.lectures?.length || 0} Lectures</span>
            </div>
            <div className={courseDetailStyles.teacherStat}>
              <User className={courseDetailStyles.statIcon} />
              <span className={courseDetailStyles.statText}>{course.teacher}</span>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className={courseDetailStyles.mainGrid}>
          {/* Video Section */}
          <div className={courseDetailStyles.videoSection}>
            <div className={courseDetailStyles.videoContainer}>
              {currentEmbedUrl ? (
                isDirectVideo ? (
                  <video controls src={currentEmbedUrl} className={courseDetailStyles.video} />
                ) : (
                  <iframe
                    title={currentVideoContent?.title || currentVideoContent?.name || "video"}
                    src={appendAutoplay(currentEmbedUrl, isCourseFree || isEnrolled)}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className={courseDetailStyles.iframe}
                  />
                )
              ) : (
                <div className={courseDetailStyles.videoPlaceholder}>
                  <div className={courseDetailStyles.videoPlaceholderBg}>
                    <div className={courseDetailStyles.videoPlaceholderOrb1} />
                    <div className={courseDetailStyles.videoPlaceholderOrb2} />
                  </div>
                  <div className={courseDetailStyles.videoPlaceholderContent}>
                    <div className={courseDetailStyles.videoPlaceholderIcon}>
                      <Play className={courseDetailStyles.videoPlaceholderPlayIcon} />
                    </div>
                    <p className={courseDetailStyles.videoPlaceholderText}>Select a lecture to play</p>
                    {!isCourseFree && !isEnrolled && (
                      <p className={courseDetailStyles.videoPlaceholderSubtext}>Enrollment required</p>
                    )}
                  </div>
                </div>
              )}

              <div className={courseDetailStyles.videoInfo}>
                <h3 className={courseDetailStyles.videoTitle}>
                  {currentVideoContent?.title || currentVideoContent?.name || "Select content to play"}
                </h3>
                <p className={courseDetailStyles.videoDescription}>
                  {selectedContent.type === "chapter" ? `Part of: ${selectedLecture?.title}` : ""}
                </p>

                {(isCourseFree || isEnrolled) && selectedContent.chapterId && (
                  <div className={courseDetailStyles.completionSection}>
                    <button
                      onClick={() => toggleChapterCompletion(selectedContent.chapterId)}
                      className={`${courseDetailStyles.completionButton} ${
                        completedChapters.has(selectedContent.chapterId)
                          ? courseDetailStyles.completionButtonCompleted
                          : courseDetailStyles.completionButtonIncomplete
                      }`}
                    >
                      {completedChapters.has(selectedContent.chapterId) ? (
                        <><CheckCircle className={courseDetailStyles.completionIcon} /> Chapter Completed</>
                      ) : (
                        <><Circle className={courseDetailStyles.completionIcon} /> Mark as Complete</>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className={courseDetailStyles.sidebar}>
            {/* Course Content */}
            <div className={courseDetailStyles.contentCard}>
              <div className={courseDetailStyles.contentHeader}>
                <h4 className={courseDetailStyles.contentTitle}>Course Content</h4>
                {isCourseFree && (
                  <div className={courseDetailStyles.freeBadge}>
                    <Sparkles className={courseDetailStyles.freeBadgeIcon} /> Free Access
                  </div>
                )}
              </div>

              <div className={courseDetailStyles.contentList}>
                {(course.lectures || []).map((lecture, index) => (
                  <div key={lecture.id} className={courseDetailStyles.lectureItem} style={{ animationDelay: `${index * 100}ms` }}>
                    <div
                      className={`${courseDetailStyles.lectureHeader} ${
                        expandedLectures.has(lecture.id) ? courseDetailStyles.lectureHeaderExpanded : courseDetailStyles.lectureHeaderCollapsed
                      }`}
                      onClick={() => onLectureHeaderClick(lecture.id)}
                    >
                      <div className={courseDetailStyles.lectureHeaderContent}>
                        <div className={courseDetailStyles.lectureLeftSection}>
                          <div className={`${courseDetailStyles.lectureChevron} ${
                            expandedLectures.has(lecture.id) ? courseDetailStyles.lectureChevronExpanded : courseDetailStyles.lectureChevronCollapsed
                          }`}>
                            <ChevronDown className="w-5 h-5" />
                          </div>
                          <div className={courseDetailStyles.lectureInfo}>
                            <div className={courseDetailStyles.lectureTitle}>{lecture.title}</div>
                            <div className={courseDetailStyles.lectureMeta}>
                              <div className={courseDetailStyles.lectureDuration}>
                                <Clock className="w-4 h-4" /> {fmtMinutes(lecture.durationMin)}
                              </div>
                              <span className={courseDetailStyles.lectureChapterCount}>{lecture.chapters?.length || 0} chapters</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {expandedLectures.has(lecture.id) && (
                      <div className={courseDetailStyles.chapterList}>
                        {(lecture.chapters || []).map((chapter) => {
                          const isCompleted = completedChapters.has(chapter.id);
                          const isSelected = selectedContent.chapterId === chapter.id && selectedContent.lectureId === lecture.id;
                          return (
                            <div
                              key={chapter.id}
                              className={`${courseDetailStyles.chapterItem} ${
                                isSelected ? courseDetailStyles.chapterSelected : courseDetailStyles.chapterNotSelected
                              } ${!isCourseFree && !isEnrolled ? courseDetailStyles.chapterDisabled : ""}`}
                              onClick={() => handleContentSelect(lecture.id, chapter.id)}
                            >
                              <div className={courseDetailStyles.chapterContent}>
                                <div className={courseDetailStyles.chapterLeftSection}>
                                  <button
                                    onClick={(e) => { e.stopPropagation(); if (isCourseFree || isEnrolled) toggleChapterCompletion(chapter.id); }}
                                    className={`${courseDetailStyles.completionToggle} ${isCompleted ? courseDetailStyles.completionToggleCompleted : courseDetailStyles.completionToggleIncomplete}`}
                                    disabled={!isCourseFree && !isEnrolled}
                                  >
                                    {isCompleted ? <CheckCircle className={courseDetailStyles.completionIconSmall} /> : <Circle className={courseDetailStyles.completionIconSmall} />}
                                  </button>
                                  <div className={courseDetailStyles.chapterText}>
                                    <div className={`${courseDetailStyles.chapterName} ${isSelected ? courseDetailStyles.chapterNameSelected : courseDetailStyles.chapterNameNotSelected}`}>
                                      {chapter.name}
                                    </div>
                                    <div className={courseDetailStyles.chapterTopic}>{chapter.topic}</div>
                                  </div>
                                </div>
                                <span className={courseDetailStyles.chapterDuration}>{fmtMinutes(chapter.durationMin)}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Card */}
            <div className={`${courseDetailStyles.pricingCard} animation-delay-200`}>
              <div className={courseDetailStyles.pricingHeader}>
                <h5 className={courseDetailStyles.pricingTitle}>Pricing</h5>
              </div>
              <div className={courseDetailStyles.pricingAmount}>
                <div className={courseDetailStyles.price}>
                  {isCourseFree ? "Free" : salePrice != null ? formatCurrency(salePrice) : originalPrice != null ? formatCurrency(originalPrice) : "Free"}
                </div>
                {!isCourseFree && hasDiscount && <div className={courseDetailStyles.originalPrice}>{formatCurrency(originalPrice)}</div>}
                {!isCourseFree && hasDiscount && (
                  <div className={courseDetailStyles.discountBadge}>
                    {Math.round(((originalPrice - salePrice) / originalPrice) * 100)}% off
                  </div>
                )}
              </div>
              <p className={courseDetailStyles.pricingDescription}>
                {isCourseFree ? "Free access · Learn anytime" : "One-time payment · Lifetime access"}
              </p>
              <div className="mt-6">
                {isCourseFree ? (
                  <button disabled className={`${courseDetailStyles.enrollButton} ${courseDetailStyles.freeEnrolledButton}`}>
                    <CheckCircle className={courseDetailStyles.enrollIcon} /> Free Course - Access Granted
                  </button>
                ) : !isEnrolled ? (
                  <button onClick={handleEnroll} disabled={isEnrolling} className={`${courseDetailStyles.enrollButton} ${courseDetailStyles.enrollPaidButton}`}>
                    {isEnrolling ? (
                      <><div className={courseDetailStyles.enrollSpinner} /> Enrolling...</>
                    ) : (
                      <><Play className={courseDetailStyles.enrollIcon} /> Enroll Now <ArrowRight className={courseDetailStyles.enrollArrow} /></>
                    )}
                  </button>
                ) : (
                  <button disabled className={`${courseDetailStyles.enrollButton} ${courseDetailStyles.enrolledButton}`}>
                    <CheckCircle className={courseDetailStyles.enrollIcon} /> Enrolled
                  </button>
                )}
              </div>
            </div>

            {/* Progress Card */}
            <div className={`${courseDetailStyles.progressCard} animation-delay-400`}>
              <div className={courseDetailStyles.progressHeader}>
                <Award className={courseDetailStyles.progressIcon} />
                <h5 className={courseDetailStyles.progressTitle}>Your Progress</h5>
              </div>
              <div className={courseDetailStyles.progressContent}>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Course Completion</span>
                    <span className="font-semibold text-indigo-600">
                      {Math.round((completedChapters.size / (course.lectures?.flatMap((l) => l.chapters || []).length || 1)) * 100)}%
                    </span>
                  </div>
                  <div className={courseDetailStyles.progressBar}>
                    <div
                      className={courseDetailStyles.progressFill}
                      style={{ width: `${(completedChapters.size / (course.lectures?.flatMap((l) => l.chapters || []).length || 1)) * 100}%` }}
                    />
                  </div>
                </div>
                <div className={courseDetailStyles.progressStats}>
                  <div className={courseDetailStyles.progressStat}>
                    <div className={courseDetailStyles.progressStatValue}>{fmtMinutes(totalMinutes)}</div>
                    <div className={courseDetailStyles.progressStatLabel}>Total Duration</div>
                  </div>
                  <div className={courseDetailStyles.progressStat}>
                    <div className={courseDetailStyles.progressStatValue}>{completedChapters.size}</div>
                    <div className={courseDetailStyles.progressStatLabel}>Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
