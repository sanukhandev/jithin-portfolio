import { signal } from "@zaakiyjs/signals";
import type { Dictionary } from "../../i18n/dictionaries";
import { siteConfig } from "../../content/site";
import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  HandIcon,
  MailIcon,
  RefreshIcon,
} from "./Icons";

export interface ContactFormProps {
  dict: Dictionary;
}

const TARGET_EMAIL = siteConfig.verifiedLinks.email || "jithinkjacob@live.it";

export function ContactForm(props: ContactFormProps) {
  const name = signal<string>("");
  const email = signal<string>("");
  const subject = signal<string>("");
  const message = signal<string>("");
  const status = signal<"idle" | "submitting" | "success" | "error">("idle");
  const errorMessage = signal<string>("");
  const copied = signal<boolean>(false);

  const t = props.dict.contact.form;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(TARGET_EMAIL);
      copied.value = true;
      window.setTimeout(() => {
        copied.value = false;
      }, 2200);
    } catch {
      copied.value = false;
    }
  };

  const handleSubmit = async (event: Event) => {
    event.preventDefault();
    status.value = "submitting";
    errorMessage.value = "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.value,
          email: email.value,
          subject: subject.value,
          message: message.value,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };

      if (res.ok && data.success) {
        status.value = "success";
      } else {
        status.value = "error";
        errorMessage.value = data.error || t.error;
      }
    } catch {
      status.value = "error";
      errorMessage.value = t.error;
    }
  };

  const resetForm = () => {
    name.value = "";
    email.value = "";
    subject.value = "";
    message.value = "";
    status.value = "idle";
    errorMessage.value = "";
  };

  const directMailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    subject.value || "Executive AI Transformation Inquiry"
  )}`;

  return (
    <div class="zk-contact-card glass-card-spatial">
      <div
        class={status.value === "success" ? "zk-contact-success" : "zk-hidden"}
        role="status"
        aria-live="polite"
      >
        <div class="zk-success-icon">
          <CheckIcon size={24} />
        </div>
        <h3 class="zk-success-title">{t.successTitle}</h3>
        <p class="zk-success-msg">{t.successMessage}</p>
        <div class="zk-success-actions">
          <a href="mailto:jithinkjacob@live.it" class="zk-btn zk-btn-primary zk-btn-sm glass-button-spatial">
            <span>{TARGET_EMAIL}</span>
            <ArrowUpRightIcon size={14} />
          </a>
          <button type="button" onClick={handleCopyEmail} class="zk-copy-pill">
            <CopyIcon size={14} />
            <span>{copied.value ? t.copied : t.copyEmail}</span>
          </button>
          <button type="button" onClick={resetForm} class="zk-ghost-btn">
            <RefreshIcon size={14} />
            <span>{t.sendAnother}</span>
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        class={status.value === "success" ? "zk-hidden" : "zk-form"}
      >
        <div class="zk-form-topbar">
          <div class="zk-form-email-row">
            <MailIcon size={15} />
            <span class="zk-mono-muted zk-desktop-inline">
              {props.dict.contact.configuredEmail}:
            </span>
            <span class="zk-mono-strong">{TARGET_EMAIL}</span>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            class="zk-copy-inline"
            aria-label={t.copyEmail}
          >
            <CopyIcon size={14} />
            <span>{copied.value ? t.copied : t.copyEmail}</span>
          </button>
        </div>

        <div class="zk-form-grid-2">
          <div>
            <label htmlFor="contact-name" class="zk-label">
              {t.nameLabel} <span>*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name.value}
              onInput={(e: Event) => {
                name.value = (e.target as HTMLInputElement).value;
              }}
              placeholder={t.namePlaceholder}
              class="zk-input"
            />
          </div>

          <div>
            <label htmlFor="contact-email" class="zk-label">
              {t.emailLabel} <span>*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email.value}
              onInput={(e: Event) => {
                email.value = (e.target as HTMLInputElement).value;
              }}
              placeholder={t.emailPlaceholder}
              class="zk-input"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" class="zk-label">
            {t.subjectLabel}
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={subject.value}
            onInput={(e: Event) => {
              subject.value = (e.target as HTMLInputElement).value;
            }}
            placeholder={t.subjectPlaceholder}
            class="zk-input"
          />
        </div>

        <div>
          <label htmlFor="contact-message" class="zk-label">
            {t.messageLabel} <span>*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={3}
            value={message.value}
            onInput={(e: Event) => {
              message.value = (e.target as HTMLTextAreaElement).value;
            }}
            placeholder={t.messagePlaceholder}
            class="zk-input zk-textarea"
          />
        </div>

        <div
          class={status.value === "error" ? "zk-error-banner" : "zk-hidden"}
          role="alert"
        >
          <AlertCircleIcon size={16} />
          <div>
            <p class="zk-error-text">{errorMessage.value}</p>
            <a href="mailto:jithinkjacob@live.it" class="zk-error-link">
              <span>{t.directEmailCta}</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
        </div>

        <div class="zk-form-footer">
          <span class="zk-form-notice">{t.securityNotice}</span>
          <button
            type="submit"
            disabled={status.value === "submitting"}
            class="zk-btn zk-btn-primary zk-btn-md glass-button-spatial"
          >
            <span>{status.value === "submitting" ? t.submitting : t.submit}</span>
            <span class={status.value === "submitting" ? "zk-inline-flex zk-spin" : "zk-hidden"}>
              <RefreshIcon size={16} />
            </span>
            <span class={status.value === "submitting" ? "zk-hidden" : "zk-inline-flex zk-hand-wave"}>
              <HandIcon size={16} />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
