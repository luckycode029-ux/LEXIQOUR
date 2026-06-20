import { useForm } from "react-hook-form";
import { IconMail, IconPhone, IconMapPin, IconSend, IconCheck } from "@tabler/icons-react";
import { siteConfig } from "~/data/site";
import styles from "./contact-form.module.css";

interface FormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    reset();
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.formWrapper}>
          <h2 className={styles.formTitle}>Send Us a Message</h2>
          <p className={styles.formSubtitle}>
            Have questions about our programs or admissions? We would love to hear from you.
          </p>

          {isSubmitSuccessful && (
            <div className={styles.successMessage} role="alert">
              <IconCheck size={18} />
              <span>Thank you! Your message has been sent. We will be in touch shortly.</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
            <div className={styles.fieldGroup}>
              <label htmlFor="name" className={styles.label}>
                Full Name <span aria-hidden>*</span>
              </label>
              <input
                id="name"
                type="text"
                className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                placeholder="Your full name"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && <span className={styles.error} role="alert">{errors.name.message}</span>}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address <span aria-hidden>*</span>
              </label>
              <input
                id="email"
                type="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                placeholder="you@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email" },
                })}
              />
              {errors.email && <span className={styles.error} role="alert">{errors.email.message}</span>}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="phone" className={styles.label}>
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                className={styles.input}
                placeholder="+91 00000 00000"
                {...register("phone")}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="message" className={styles.label}>
                Message <span aria-hidden>*</span>
              </label>
              <textarea
                id="message"
                rows={5}
                className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                placeholder="Tell us about your interest or query..."
                {...register("message", { required: "Message is required", minLength: { value: 20, message: "Message must be at least 20 characters" } })}
              />
              {errors.message && <span className={styles.error} role="alert">{errors.message.message}</span>}
            </div>

            <button type="submit" className={styles.submit} disabled={isSubmitting}>
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  <IconSend size={16} stroke={1.5} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        <aside className={styles.infoWrapper}>
          <h3 className={styles.infoTitle}>Get in Touch</h3>
          <p className={styles.infoText}>
            Whether you are a prospective student, a corporate partner, or a hospitality professional looking to
            advance your career, we are here to guide you.
          </p>

          <div className={styles.contactItems}>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <IconMapPin size={18} stroke={1.5} />
              </div>
              <div>
                <span className={styles.contactLabel}>Location</span>
                <span className={styles.contactValue}>{siteConfig.contact.address}</span>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <IconMail size={18} stroke={1.5} />
              </div>
              <div>
                <span className={styles.contactLabel}>Email</span>
                <a href={`mailto:${siteConfig.contact.email}`} className={styles.contactValue}>
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <IconPhone size={18} stroke={1.5} />
              </div>
              <div>
                <span className={styles.contactLabel}>Phone</span>
                <a href={`tel:${siteConfig.contact.phone}`} className={styles.contactValue}>
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>
          </div>

          <div className={styles.mapPlaceholder}>
            <p>Mumbai, Maharashtra, India</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
