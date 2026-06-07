import React, { useState } from "react";
import { Mail, Phone, User, MessageSquare, Send } from "lucide-react";
import { contactStyles } from "../assets/dummyStyles";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone) => /^\d{10}$/.test(phone);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "phone") {
      setPhoneError(value && !validatePhone(value) ? "Please enter a valid 10-digit phone number" : "");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validatePhone(formData.phone)) { setPhoneError("Please enter a valid 10-digit phone number"); return; }
    setIsSubmitting(true);
    const msg = `Name: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0ASubject: ${formData.subject}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/918299431275?text=${msg}`, "_blank");
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  const isFormValid = formData.name && formData.email && validatePhone(formData.phone) && formData.subject && formData.message;

  return (
    <div className={contactStyles.container}>
      <div className={contactStyles.mainContainer}>
        <div className={contactStyles.header}>
          <h1 className={contactStyles.title}>Contact Us</h1>
        </div>

        <div className={contactStyles.mainSection}>
          {/* Form */}
          <div className={contactStyles.formContainer}>
            <div className={contactStyles.formGlow1} />
            <div className={contactStyles.formGlow2} />
            <form onSubmit={handleSubmit} className={contactStyles.form}>
              <div className={contactStyles.formElements}>
                <div className={contactStyles.formGrid}>
                  {/* Name */}
                  <div className={contactStyles.formGroup}>
                    <label className={contactStyles.label}>
                      <User className={`${contactStyles.labelIcon} ${contactStyles.colors.purple.icon}`} size={16} />
                      Full Name *
                    </label>
                    <input
                      type="text" name="name" value={formData.name} onChange={handleChange} required
                      className={`${contactStyles.input} ${contactStyles.colors.purple.focus}`}
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email */}
                  <div className={contactStyles.formGroup}>
                    <label className={contactStyles.label}>
                      <Mail className={`${contactStyles.labelIcon} ${contactStyles.colors.blue.icon}`} size={16} />
                      Email Address *
                    </label>
                    <input
                      type="email" name="email" value={formData.email} onChange={handleChange} required
                      className={`${contactStyles.input} ${contactStyles.colors.blue.focus}`}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className={contactStyles.formGroup}>
                  <label className={contactStyles.label}>
                    <Phone className={`${contactStyles.labelIcon} ${contactStyles.colors.green.icon}`} size={16} />
                    Phone Number *
                  </label>
                  <input
                    type="tel" name="phone" value={formData.phone} onChange={handleChange} required
                    inputMode="numeric" maxLength={10}
                    className={`${contactStyles.input} ${contactStyles.colors.green.focus} ${phoneError ? contactStyles.inputError : ""}`}
                    placeholder="10-digit phone number"
                  />
                  {phoneError && <p className={contactStyles.errorText}>{phoneError}</p>}
                </div>

                {/* Subject */}
                <div className={contactStyles.formGroup}>
                  <label className={contactStyles.label}>
                    <MessageSquare className={`${contactStyles.labelIcon} ${contactStyles.colors.purple.icon}`} size={16} />
                    Subject *
                  </label>
                  <select name="subject" value={formData.subject} onChange={handleChange} required className={`${contactStyles.select} ${contactStyles.colors.purple.focus}`}>
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Project Collaboration">Project Collaboration</option>
                    <option value="Support">Support</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div className={contactStyles.formGroup}>
                  <label className={contactStyles.label}>
                    <MessageSquare className={`${contactStyles.labelIcon} ${contactStyles.colors.blue.icon}`} size={16} />
                    Message *
                  </label>
                  <textarea
                    name="message" value={formData.message} onChange={handleChange} required rows={4}
                    className={`${contactStyles.textarea} ${contactStyles.colors.blue.focus}`}
                    placeholder="Write your message here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className={`${contactStyles.submitButton} ${isFormValid && !isSubmitting ? contactStyles.submitButtonEnabled : contactStyles.submitButtonDisabled}`}
                >
                  {isSubmitting ? (
                    <><div className={contactStyles.spinner} /> Sending...</>
                  ) : (
                    <><Send className={contactStyles.submitIcon} size={18} /> Send via WhatsApp</>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Animation / Info */}
          <div className={contactStyles.animationContainer}>
            <div className={contactStyles.animationWrapper}>
              <div className="text-center p-8">
                <div className="text-6xl mb-4">📬</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Get In Touch</h3>
                <p className="text-gray-600">We'd love to hear from you. Send us a message!</p>
                <div className="mt-6 space-y-3 text-left">
                  <p className="flex items-center gap-2 text-gray-700"><Mail size={16} className="text-purple-500" /> hexagonsservices@gmail.com</p>
                  <p className="flex items-center gap-2 text-gray-700"><Phone size={16} className="text-green-500" /> +91 8299431275</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
