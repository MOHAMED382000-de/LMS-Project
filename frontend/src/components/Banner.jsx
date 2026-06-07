import React from "react";
import { bannerStyles, customStyles } from "../assets/dummyStyles";
import { floatingIcons, features } from "../assets/dummyBanner";
import BannerImage from "../assets/BannerImage2.png";

const Banner = () => {
  return (
    <div className={bannerStyles.container}>
      <div className={bannerStyles.floatingIconsWrapper}>
        {floatingIcons.map((icon, i) => (
          <img
            key={i}
            src={icon.src}
            alt={icon.alt || ""}
            className={`${bannerStyles.floatingIcon} ${icon.pos}`}
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
      </div>

      <div className={bannerStyles.mainContent}>
        <div className={bannerStyles.grid}>
          <div className={bannerStyles.leftContent}>
            <div className={bannerStyles.badge}>
              <span className={bannerStyles.badgeText}>🚀 Welcome to Learning</span>
            </div>

            <h1 className={bannerStyles.heading}>
              <span className={bannerStyles.headingSpan1}>Transform Your Future</span>
              <span className={bannerStyles.headingSpan2}>With Expert Learning</span>
            </h1>

            <p className={bannerStyles.description}>
              Join thousands of students mastering new skills with our comprehensive courses.
            </p>

            <div className={bannerStyles.featuresGrid}>
              {features.map((feature, idx) => (
                <div key={idx} className={bannerStyles.featureItem}>
                  <div className={bannerStyles.featureIconContainer}>
                    <span className={bannerStyles.featureIcon}>✓</span>
                  </div>
                  <span className={bannerStyles.featureText}>{feature.text}</span>
                </div>
              ))}
            </div>

            <div className={bannerStyles.buttonsContainer}>
              <button className={bannerStyles.buttonGetStarted}>
                Get Started
              </button>
              <button className={bannerStyles.buttonViewDemo}>
                View Demo
              </button>
            </div>
          </div>

          <div className={bannerStyles.imageContainer}>
            <img
              src={BannerImage}
              alt="Learning platform"
              className={bannerStyles.image}
            />
          </div>
        </div>
      </div>

      <style>{customStyles}</style>
    </div>
  );
};

export default Banner;
