export default function Footer() {
  return (
    <footer className="shell site-footer">
      <a className="wordmark" href="#top" aria-label="av. — Back to top">
        av<span>.</span>
      </a>
      <p>
        © {new Date().getFullYear()} Atharv Kumar Verma
        <span>Curiosity, put to work.</span>
      </p>
      <div>
        <a
          href="https://github.com/gitatharv2003"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/atharv-kumar-verma"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a href="#top" className="back-to-top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
