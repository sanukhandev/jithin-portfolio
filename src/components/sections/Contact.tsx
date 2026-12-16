import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { siteConfig } from "../../content/site";
import { ContactBackgroundAnimation } from "../ui/ContactBackgroundAnimation";
import { ContactForm } from "../ui/ContactForm";
import { ArrowUpRightIcon, GlobeIcon, MailIcon, MapPinIcon, PhoneIcon } from "../ui/Icons";

export interface ContactProps {
  locale: Locale;
  dict: Dictionary;
}

export function Contact(props: ContactProps) {
  return (
    <section
      id="contact"
      class="zk-section zk-section-surface zk-contact-section zk-section-cv"
      aria-labelledby="contact-heading"
    >
      <ContactBackgroundAnimation />

      <div class="zk-container zk-rel-z">
        <div class="zk-contact-grid">
          <div class="zk-contact-info" data-reveal="true">
            <span class="zk-eyebrow">{props.dict.contact.eyebrow}</span>
            <h2 id="contact-heading" class="zk-section-title">
              {props.dict.contact.heading}
            </h2>
            <p class="zk-section-sub">{props.dict.contact.subheading}</p>

            <div class="zk-coord-stack">
              <div class="zk-coord-card glass-card-spatial">
                <span class="zk-coord-label">EXECUTIVE ROLE &amp; FIRM</span>
                <div class="zk-coord-row">
                  <span class="zk-coord-val">{siteConfig.role[props.locale]}</span>
                  <a
                    href="https://desertwhales.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="zk-inline-link"
                  >
                    <span>{siteConfig.company.name}</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                </div>
              </div>

              <div class="zk-coord-grid-2">
                <div class="zk-coord-box">
                  <div class="zk-coord-icon-row">
                    <GlobeIcon size={14} />
                    <span class="zk-coord-label">PRESENCE</span>
                  </div>
                  <span class="zk-coord-val-sm">{siteConfig.company.presence}</span>
                </div>

                <div class="zk-coord-box">
                  <div class="zk-coord-icon-row">
                    <MapPinIcon size={14} />
                    <span class="zk-coord-label">BASE LOCATION</span>
                  </div>
                  <span class="zk-coord-val-sm">{siteConfig.location[props.locale]}</span>
                </div>
              </div>

              <div class="zk-coord-box zk-coord-comm">
                <div class="zk-coord-row">
                  <div class="zk-coord-icon-row">
                    <MailIcon size={14} />
                    <span class="zk-coord-label">DIRECT EMAIL</span>
                  </div>
                  <a
                    href="mailto:jithinkjacob@live.it"
                    class="zk-comm-link"
                  >
                    {siteConfig.verifiedLinks.email}
                  </a>
                </div>
                <div class="zk-coord-row zk-coord-sep">
                  <div class="zk-coord-icon-row">
                    <PhoneIcon size={14} />
                    <span class="zk-coord-label">DIRECT PHONE</span>
                  </div>
                  <span class="zk-comm-val">{siteConfig.phone}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="zk-contact-form-col" data-reveal="true">
            <ContactForm dict={props.dict} />
          </div>
        </div>
      </div>
    </section>
  );
}
