import { Link } from "react-router";
import { IconBrandInstagram, IconBrandLinkedin, IconBrandFacebook, IconBrandTwitter } from "@tabler/icons-react";
import { siteConfig } from "~/data/site";
import styles from "./footer.module.css";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Contact", to: "/contact" },
];

const PROGRAM_LINKS = [
  { label: "Wine Certifications", to: "/programs" },
  { label: "Spirits Certifications", to: "/programs" },
  { label: "Sake Certification", to: "/programs" },
  { label: "Hospitality Languages", to: "/programs" },
];

const SOCIAL_LINKS = [
  { Icon: IconBrandInstagram, label: "Instagram", href: siteConfig.social.instagram },
  { Icon: IconBrandLinkedin, label: "LinkedIn", href: siteConfig.social.linkedin },
  { Icon: IconBrandFacebook, label: "Facebook", href: siteConfig.social.facebook },
  { Icon: IconBrandTwitter, label: "Twitter", href: siteConfig.social.twitter },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.container}>
          <div className={styles.brand}>
            <div className={styles.logoText}>LEXIQOUR</div>
            <p className={styles.logoSub}>School of Global Beverages</p>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <div className={styles.socials}>
              {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                <a key={label} href={href} aria-label={label} className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                  <Icon size={17} stroke={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <ul className={styles.linkList} role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Programs</h4>
            <ul className={styles.linkList} role="list">
              {PROGRAM_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Contact</h4>
            <address className={styles.contactInfo}>
              <p>{siteConfig.contact.address}</p>
              <a href={`mailto:${siteConfig.contact.email}`} className={styles.footerLink}>
                {siteConfig.contact.email}
              </a>
              <a href={`tel:${siteConfig.contact.phone}`} className={styles.footerLink}>
                {siteConfig.contact.phone}
              </a>
            </address>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            &copy; {siteConfig.founded} {siteConfig.name}. All rights reserved.
          </p>
          <p className={styles.subtext}>Crafted with precision. Built for excellence.</p>
        </div>
      </div>
    </footer>
  );
}
