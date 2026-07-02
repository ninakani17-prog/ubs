export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <div className={`footer-band ${className}`.trim()}>
      <div className="footer-top">
        {/* Footer Links Column */}
        <div className="footer-links-col">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Contact Us
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Feedback
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Protect Yourself From Website Fraud
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Employer Portal
          </a>
        </div>

        {/* Alight Brand Section */}
        <div className="alight-brand">
          <div className="alight-wordmark">
            <span className="work">alight</span>
            <span className="life">worklife</span>
            <span className="dot">.</span>
          </div>
          <div className="store-btns">
            {/* Apple App Store Button */}
            <a
              href="#"
              className="store-btn"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div>
                <div className="store-btn-txt-top">Download on the</div>
                <div className="store-btn-txt-bot">App Store</div>
              </div>
            </a>
            {/* Google Play Button */}
            <a
              href="#"
              className="store-btn"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M3.18 23.76c.37.2.8.22 1.18.03l11.63-6.63-2.6-2.6-10.21 9.2zM.5 1.43C.19 1.85 0 2.43 0 3.15v17.7c0 .72.19 1.3.5 1.72l.09.09 9.91-9.91v-.23L.59 1.34.5 1.43zM19.26 9.81L16.01 8l-2.89 2.88 2.89 2.88 3.26-1.82c.93-.52.93-1.61 0-2.13zM4.36.21L15.99 6.84l-2.6 2.6L3.18.24C3.56.05 4 .02 4.36.21z" />
              </svg>
              <div>
                <div className="store-btn-txt-top">GET IT ON</div>
                <div className="store-btn-txt-bot">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <div className="footer-bottom-links">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Privacy Policy
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Terms Of Use
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Cookie Notice
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Cookie Settings [Do Not Sell or Share My Personal Information]
          </a>
        </div>
        <div className="footer-copy">©2026 Alight Solutions. All rights reserved.</div>
      </div>
    </div>
  )
}
