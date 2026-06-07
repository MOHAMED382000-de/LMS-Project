import React, { useState } from "react";
import { Star, Mail } from "lucide-react";
import { facultyStyles } from "../assets/dummyStyles";
import sampleTeachers from "../assets/dummyFaculty";

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const FacultyPage = () => {
  const [ratings, setRatings] = useState(() =>
    Object.fromEntries(sampleTeachers.map((t) => [t.id, t.initialRating]))
  );

  return (
    <div className={facultyStyles.container}>
      <style>{facultyStyles.animations}</style>
      <div className={facultyStyles.header}>
        <div className={facultyStyles.headerContent}>
          <h1 className={facultyStyles.title}>Our Faculty</h1>
          <div className={facultyStyles.titleDivider} />
          <p className={facultyStyles.subtitle}>Meet our experienced instructors dedicated to your success</p>
        </div>
      </div>

      <div className={facultyStyles.facultySection}>
        <div className={facultyStyles.facultyContainer}>
          <div className={facultyStyles.facultyGrid}>
            {sampleTeachers.map((teacher, index) => (
              <div key={teacher.id} className={facultyStyles.card} style={{ animationDelay: `${index * 0.06}s` }}>
                <div className={facultyStyles.teacherCard}>
                  <div className={facultyStyles.imageContainer}>
                    <div className={facultyStyles.imageWrapper}>
                      <img src={teacher.image} alt={teacher.name} className={facultyStyles.image} />
                    </div>
                    <div className={facultyStyles.experienceBadge}>
                      <span className={facultyStyles.experienceBadgeContent}>{teacher.experience}</span>
                    </div>
                  </div>

                  <div className={facultyStyles.teacherInfo}>
                    <h3 className={facultyStyles.teacherName}>{teacher.name}</h3>
                    <p className={facultyStyles.teacherQualification}>{teacher.qualification}</p>
                    <p className={facultyStyles.teacherBio}>{teacher.bio}</p>
                  </div>

                  <div className={facultyStyles.ratingContainer}>
                    <div className={facultyStyles.starRating}>
                      <div className={facultyStyles.starsContainer}>
                        {[...Array(5)].map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setRatings((prev) => ({ ...prev, [teacher.id]: i + 1 }))}
                            className={`${facultyStyles.starButton} ${i < Math.round(ratings[teacher.id]) ? facultyStyles.starButtonActive : facultyStyles.starButtonInactive}`}
                          >
                            <Star
                              size={18}
                              className={i < Math.round(ratings[teacher.id]) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-1">{ratings[teacher.id]?.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className={facultyStyles.socialContainer}>
                    <a href={`mailto:${teacher.email}`} className={`${facultyStyles.socialIcon} ${facultyStyles.socialIconEmail}`} aria-label="Email">
                      <Mail size={18} className={facultyStyles.socialIconSvg} />
                    </a>
                    <a href={teacher.linkedin} target="_blank" rel="noopener noreferrer" className={`${facultyStyles.socialIcon} ${facultyStyles.socialIconLinkedin}`} aria-label="LinkedIn">
                      <LinkedinIcon />
                    </a>
                    <a href={teacher.instagram} target="_blank" rel="noopener noreferrer" className={`${facultyStyles.socialIcon} ${facultyStyles.socialIconInstagram}`} aria-label="Instagram">
                      <InstagramIcon />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyPage;
