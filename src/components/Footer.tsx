export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__links">
        <a className="footer-link" href="/about">
          About
        </a>
        <a className="footer-link" href="/photos">
          Photos
        </a>
        <a
          className="resume-link footer-link"
          href="/resume_jk.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume
        </a>
      </div>
    </footer>
  );
}
