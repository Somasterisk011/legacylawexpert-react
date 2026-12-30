import { useEffect, useRef, useState } from "react";
import InfoImg from "../../assets/images/error.webp";
import "./Disclaimer.css";
import DisclaimerContent from "./DisclaimerContent";

interface DisclaimerModalProps {
  open: boolean;
  onAccept: () => void;
  onClose?: () => void;
}

export default function DisclaimerModal({
  open,
  onAccept,
  onClose,
}: DisclaimerModalProps) {
  const [checked, setChecked] = useState(false);

  const continueButtonRef = useRef<HTMLButtonElement>(null);

  /* Lock page scroll */

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  /* Focus Continue button when checkbox is checked */

  useEffect(() => {
    if (checked) {
      continueButtonRef.current?.focus();
    }
  }, [checked]);

  if (!open) return null;

  return (
    <div
      className="disclaimer-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
    >
      <div className="disclaimer-modal">
        {/* Header */}

        <header className="disclaimer-header">
          <div className="disclaimer-company">Legal Notice</div>

          <h2 id="disclaimer-title" className="disclaimer-title">
            Disclaimer
          </h2>

          <div className="disclaimer-divider" />
        </header>

        {/* Body */}

        <section className="disclaimer-body">
          <div className="disclaimer-content">
            <DisclaimerContent />
          </div>

          {/* Notice */}

          <div className="disclaimer-note">
            <img src={InfoImg} alt="" loading="lazy" decoding="async" />

            <p>
              By continuing to use this website, you acknowledge that you have
              read and understood this disclaimer.
            </p>
          </div>

          {/* Checkbox */}

          <label className="disclaimer-check">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />

            <span>
              I have read and understood the above disclaimer and wish to
              continue.
            </span>
          </label>
        </section>

        {/* Footer */}

        <footer className="disclaimer-footer">
          <div className="disclaimer-links">
            <a href="/privacy-policy" target="_blank">
              Privacy Policy
            </a>

            <a href="/terms-of-service" target="_blank">
              Terms of Services
            </a>
          </div>

          <button
            ref={continueButtonRef}
            type="button"
            disabled={!checked}
            className={`disclaimer-btn ${checked ? "active" : ""}`}
            onClick={() => {
              onAccept();

              onClose?.();
            }}
          >
            Continue
          </button>
        </footer>
      </div>
    </div>
  );
}
