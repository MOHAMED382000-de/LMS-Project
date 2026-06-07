import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowRight, BookOpen, Users, FileText, HelpCircle, Shield } from "lucide-react";
import { footerStyles, footerBackgroundStyles, footerCustomStyles } from "../assets/dummyStyles";
import { socialIcons, quickLinks, supportLinks, contactInfo } from "../assets/dummyFooter";

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.776-8.894L2.25 2.25h6.928l4.203 5.542L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const iconMap = {
  Twitter: TwitterIcon,
  Instagram: InstagramIcon,
  Linkedin: LinkedinIcon,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  BookOpen,
  Users,
  FileText,
  HelpCircle,
  Shield,
};

const Footer = () => {
  return (
    <footer className={footerStyles.footer}>
      <div className="absolute inset-0 pointer-events-none">
        <div className={footerBackgroundStyles.floatingOrb1} />
        <div className={footerBackgroundStyles.floatingOrb2} />
        <div className={footerBackgroundStyles.floatingOrb3} />
        <div className={footerBackgroundStyles.floatingOrb4} />
        <div className={footerBackgroundStyles.gridOverlay}>
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(rgba(99,102,241,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.1) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
      </div>

      <div className={footerStyles.container}>
        <div className={footerStyles.grid}>
          <div className={footerStyles.brandSection}>
            <div className={footerStyles.brandContainer}>
              <h2 className={footerStyles.brandTitle}>LearnHub</h2>
            </div>
            <p className={footerStyles.brandDescription}>
              Empowering learners worldwide with quality education and practical skills.
            </p>
          </div>

          <div>
            <h3 className={footerStyles.sectionHeader}>Quick Links</h3>
            <ul className={footerStyles.linksList}>
              {quickLinks.map((link) => {
                const Icon = iconMap[link.iconKey] || ArrowRight;
                return (
                  <li key={link.name}>
                    <Link to={link.href} className={footerStyles.linkItem}>
                      <Icon className={footerStyles.linkIcon} size={16} />
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className={footerStyles.sectionHeader}>Support</h3>
            <ul className={footerStyles.linksList}>
              {supportLinks.map((link) => {
                const Icon = iconMap[link.iconKey] || HelpCircle;
                return (
                  <li key={link.name}>
                    <a href={link.href} className={footerStyles.linkItem}>
                      <Icon className={footerStyles.linkIcon} size={16} />
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className={footerStyles.sectionHeader}>Contact</h3>
            <div className={footerStyles.contactSpace}>
              <div className={footerStyles.contactItem}>
                <div className={footerStyles.contactIconContainer} style={{ background: "linear-gradient(135deg,#e0f2fe,#bfdbfe)" }}>
                  <MapPin className="w-4 h-4 text-blue-600" />
                </div>
                <div className={footerStyles.contactTextContainer}>
                  <p className={footerStyles.contactTextPrimary}>{contactInfo.addressLine1}, {contactInfo.city}</p>
                </div>
              </div>
              <div className={footerStyles.contactItem}>
                <div className={footerStyles.contactIconContainer} style={{ background: "linear-gradient(135deg,#f3e8ff,#e9d5ff)" }}>
                  <Phone className="w-4 h-4 text-purple-600" />
                </div>
                <div className={footerStyles.contactTextContainer}>
                  <p className={footerStyles.contactTextPrimary}>{contactInfo.phone}</p>
                  <p className={footerStyles.contactTextSecondary}>{contactInfo.phoneHours}</p>
                </div>
              </div>
              <div className={footerStyles.contactItem}>
                <div className={footerStyles.contactIconContainer} style={{ background: "linear-gradient(135deg,#d1fae5,#a7f3d0)" }}>
                  <Mail className="w-4 h-4 text-emerald-600" />
                </div>
                <div className={footerStyles.contactTextContainer}>
                  <p className={footerStyles.contactTextPrimary}>{contactInfo.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={footerStyles.socialSection}>
          <div className={footerStyles.socialContainer}>
            <div className={footerStyles.socialIconsContainer}>
              {socialIcons.map((social, index) => {
                const IconComponent = iconMap[social.iconKey] || TwitterIcon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    aria-label={social.name}
                    className={footerStyles.socialIconLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <div className={`${footerStyles.socialIconContainer} ${social.bgColor}`}>
                      <div className={footerStyles.socialIconInner}>
                        <IconComponent className={footerStyles.socialIcon} />
                      </div>
                      <div className={footerStyles.socialTooltip}>
                        {social.name}
                        <div className={footerStyles.socialTooltipArrow} />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
            <div className={footerStyles.designCredit}>
              <div className={footerStyles.designCreditContainer}>
                <p className={footerStyles.designCreditText}>
                  © 2025 Designed by
                  <a href={contactInfo.website} className={footerStyles.designCreditLink} target="_blank" rel="noopener noreferrer">
                    {" "}{contactInfo.designBy}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{footerCustomStyles}</style>
    </footer>
  );
};

export default Footer;
