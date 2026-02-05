export default function Header() {
  return (
    <header className="site-header">
      <a className="site-header__name" href="/">
        Justin Kim
      </a>
      <nav className="site-header__links">
        <a
          className="icon-link"
          href="https://github.com/justinkimicbc"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.5c.5.08.68-.22.68-.48v-1.7c-2.77.6-3.35-1.34-3.35-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.9 1.53 2.36 1.08 2.94.82.1-.64.35-1.08.64-1.33-2.22-.26-4.55-1.12-4.55-4.98 0-1.1.4-2 1.03-2.7-.1-.26-.45-1.3.1-2.7 0 0 .85-.27 2.8 1.02a9.6 9.6 0 0 1 5.1 0c1.95-1.3 2.8-1.02 2.8-1.02.55 1.4.2 2.44.1 2.7.64.7 1.03 1.6 1.03 2.7 0 3.87-2.34 4.72-4.57 4.97.36.3.7.9.7 1.85v2.75c0 .26.18.56.68.48A10 10 0 0 0 12 2Z" />
          </svg>
        </a>
        <a
          className="icon-link"
          href="https://linkedin.com/in/kimjjb"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.06c.53-1 1.83-2.06 3.76-2.06 4.02 0 4.76 2.64 4.76 6.07V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.74V21h-4V9Z" />
          </svg>
        </a>
        <a className="icon-link" href="mailto:kimjjb@gmail.com" aria-label="Email">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l8 5 8-5V7H4Zm16 10V10l-8 5-8-5v7h16Z" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
