import React, { useState, useEffect } from "react";
import { Star, Shield } from "lucide-react";
import { aboutUsStyles, aboutUsAnimations } from "../assets/dummyStyles";
import { counterTargets, statsMeta, teamMembers, values, testimonials } from "../assets/dummyAbout";
import AboutBannerImage from "../assets/AboutBannerImage.png";

const AboutUsPage = () => {
  const [counterValues, setCounterValues] = useState(
    Object.fromEntries(Object.keys(counterTargets).map((k) => [k, 0]))
  );

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const timers = [];

    Object.keys(counterTargets).forEach((key) => {
      let current = 0;
      const target = counterTargets[key];
      const increment = target / steps;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(timer); }
        setCounterValues((prev) => ({ ...prev, [key]: Math.floor(current) }));
      }, stepDuration);
      timers.push(timer);
    });

    return () => timers.forEach((t) => clearInterval(t));
  }, []);

  const formatStatNumber = (key) => {
    if (key === "support") return "24/7";
    if (key === "successRate") return `${counterValues.successRate}%`;
    const val = counterValues[key] ?? 0;
    return key === "certificates" ? `${val.toLocaleString()}+` : `${val.toLocaleString()}+`;
  };

  return (
    <div className={aboutUsStyles.container}>
      <style>{aboutUsAnimations}</style>

      {/* Hero */}
      <section className={aboutUsStyles.heroSection}>
        <div className={aboutUsStyles.heroBackground}>
          <div
            className={aboutUsStyles.heroImageContainer}
            style={{ backgroundImage: `url(${AboutBannerImage})` }}
          />
          <div className={aboutUsStyles.heroVignette} style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.0) 70%, rgba(0,0,0,0.72) 100%)" }} />
          <div className={aboutUsStyles.heroTint} />
        </div>
        <div className={aboutUsStyles.heroContent}>
          <div className={aboutUsStyles.trustBadge}>
            <Shield className={aboutUsStyles.trustIcon} size={20} />
            <span>Trusted by 50,000+ Students Worldwide</span>
          </div>
          <h1 className={aboutUsStyles.mainHeading}>About LearnHub</h1>
          <p className={aboutUsStyles.subHeading}>
            Empowering learners worldwide with quality education and practical skills
          </p>
          <div className={aboutUsStyles.statsGrid}>
            {statsMeta.slice(0, 4).map((stat) => (
              <div key={stat.key} className={aboutUsStyles.statCard}>
                <div className={aboutUsStyles.statNumber}>{formatStatNumber(stat.key)}</div>
                <div className={aboutUsStyles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={aboutUsStyles.valuesSection}>
        <div className={aboutUsStyles.sectionGrid}>
          <div className={aboutUsStyles.valuesHeader}>
            <div className={aboutUsStyles.valuesBadge}>
              <Shield className={aboutUsStyles.valuesBadgeIcon} size={20} />
              <span className={aboutUsStyles.valuesBadgeText}>Our Guiding Principles</span>
            </div>
            <h2 className={aboutUsStyles.valuesTitle}>Core Values That Define Us</h2>
            <p className={aboutUsStyles.valuesSubtitle}>The foundation of everything we do at LearnHub</p>
          </div>
          <div className={aboutUsStyles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={aboutUsStyles.valueCard}>
                <div className={`${aboutUsStyles.valueGradient} ${value.color}`} />
                <h3 className={aboutUsStyles.valueCardTitle}>{value.title}</h3>
                <p className={aboutUsStyles.valueCardDescription}>{value.description}</p>
                <ul className={aboutUsStyles.valueFeatures}>
                  {value.features.map((feature, fi) => (
                    <li key={fi} className={aboutUsStyles.valueFeatureItem}>
                      <div className={`${aboutUsStyles.valueFeatureDot} ${value.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className={`${aboutUsStyles.valueUnderline} ${value.color}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={aboutUsStyles.teamSection}>
        <div className={aboutUsStyles.teamHeader}>
          <h2 className={aboutUsStyles.teamTitle}>Meet Our Team</h2>
          <p className={aboutUsStyles.teamSubtitle}>The passionate people behind LearnHub</p>
        </div>
        <div className={aboutUsStyles.teamGrid}>
          {teamMembers.map((member, index) => (
            <div key={index} className={aboutUsStyles.teamMember}>
              <div className={aboutUsStyles.teamImageContainer}>
                <img src={member.image} alt={member.name} className={aboutUsStyles.teamImage} />
              </div>
              <h3 className={aboutUsStyles.teamName}>{member.name}</h3>
              <p className={aboutUsStyles.teamRole}>{member.role}</p>
              <p className={aboutUsStyles.teamBio}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={aboutUsStyles.testimonialsSection}>
        <div className={aboutUsStyles.sectionGrid}>
          <div className={aboutUsStyles.testimonialsHeader}>
            <h2 className={aboutUsStyles.testimonialsTitle}>What Our Students Say</h2>
            <p className={aboutUsStyles.testimonialsSubtitle}>Real stories from real learners</p>
          </div>
          <div className={aboutUsStyles.testimonialsGrid}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className={aboutUsStyles.testimonialCard}>
                <div className={aboutUsStyles.testimonialStars}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className={aboutUsStyles.testimonialStar} size={16} />
                  ))}
                </div>
                <p className={aboutUsStyles.testimonialText}>"{testimonial.text}"</p>
                <div className={aboutUsStyles.testimonialAuthor}>
                  <img src={testimonial.image} alt={testimonial.name} className={aboutUsStyles.testimonialAvatar} />
                  <div>
                    <div className={aboutUsStyles.testimonialAuthorName}>{testimonial.name}</div>
                    <div className={aboutUsStyles.testimonialAuthorRole}>{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
