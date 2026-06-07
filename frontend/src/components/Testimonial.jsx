import React from "react";
import { Star, CheckCircle, Calendar } from "lucide-react";
import { testimonialStyles } from "../assets/dummyStyles";
import testimonials from "../assets/dummyTestimonial";

const Testimonial = () => {
  return (
    <section className={testimonialStyles.section}>
      <style>{testimonialStyles.animations}</style>
      <div className={testimonialStyles.container}>
        <div className={testimonialStyles.badge}>
          <span className={testimonialStyles.badgeDot} />
          <span className={testimonialStyles.badgeText}>Student Reviews</span>
        </div>
        <h2 className={testimonialStyles.title}>
          <span className={testimonialStyles.titleGradient}>What Our Students Say</span>
        </h2>
        <p className={testimonialStyles.subtitle}>Real stories from learners who transformed their careers</p>
      </div>

      <div className={testimonialStyles.grid}>
        {testimonials.map((t, index) => (
          <div key={t.id} className={testimonialStyles.cardWrapper} style={{ animationDelay: `${index * 150}ms` }}>
            <div className={testimonialStyles.glowBorder} />
            <div className={testimonialStyles.card}>
              <div className={testimonialStyles.courseBadge}>
                <span className={testimonialStyles.courseBadgeDot} />
                <span className={testimonialStyles.courseBadgeText}>{t.course}</span>
              </div>
              <div className={testimonialStyles.content}>
                <div className={testimonialStyles.avatarContainer}>
                  <div className={testimonialStyles.avatarWrapper}>
                    <img src={t.avatar} alt={t.name} className={testimonialStyles.avatarImage} />
                  </div>
                </div>
                <div className={testimonialStyles.userInfo}>
                  <div className={testimonialStyles.userHeader}>
                    <div>
                      <h4 className={testimonialStyles.userName}>{t.name}</h4>
                      <p className={testimonialStyles.userRole}>{t.role}</p>
                    </div>
                    <div className={testimonialStyles.ratingContainer}>
                      <div className={testimonialStyles.starsContainer}>
                        {[1,2,3,4,5].map((star) => (
                          <Star key={star} className={`${testimonialStyles.star} ${star <= Math.round(t.rating) ? testimonialStyles.starActive : testimonialStyles.starInactive}`} size={14} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className={testimonialStyles.message}>"{t.message}"</p>
              <div className={testimonialStyles.footer}>
                <div className={testimonialStyles.verified}>
                  <CheckCircle className={testimonialStyles.verifiedIcon} size={14} />
                  <span>Verified Student</span>
                </div>
                <div className={testimonialStyles.date}>
                  <Calendar className={testimonialStyles.dateIcon} size={14} />
                  <span>2025</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
