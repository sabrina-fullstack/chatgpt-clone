import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export default function About() {
  return (
    <main className="page about">
      <h1>
        About
        <span className="title-dot" />
      </h1>
      <p className="about-subtitle">
        Continuous conversational AI with MySQL persistent history
      </p>

      <section>
        <h2>
          <span className="h2-icon">
            <Icon>
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <rect x="8" y="2" width="8" height="4" rx="1" />
            </Icon>
          </span>
          The project
        </h2>
        <p>
          Chat Clone is a ChatGPT-style web application. You can hold a
          continuous conversation with an AI assistant: it answers in the same
          context, and the whole conversation stays on screen.
        </p>
        <ul className="check-list">
          <li>Every conversation and message is saved in a MySQL database.</li>
          <li>Each message records who wrote it (user or assistant).</li>
          <li>The full history is sent to the AI with each new message.</li>
          <li>The "New chat" button starts a fresh conversation.</li>
          <li>The AI API key stays on the server, never in the browser.</li>
        </ul>
      </section>

      <section>
        <h2>
          <span className="h2-icon">
            <Icon>
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </Icon>
          </span>
          Technologies
        </h2>
        <div className="tech-grid">
          <div className="tech-badge">
            <div className="tech-head">
              <Icon>
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </Icon>
              <span className="tech-label">Frontend</span>
            </div>
            <div className="tech-value">React, TypeScript, Vite</div>
          </div>
          <div className="tech-badge">
            <div className="tech-head">
              <Icon>
                <rect x="2" y="2" width="20" height="8" rx="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" />
                <line x1="6" y1="6" x2="6.01" y2="6" />
                <line x1="6" y1="18" x2="6.01" y2="18" />
              </Icon>
              <span className="tech-label">Backend</span>
            </div>
            <div className="tech-value">Node.js, Express, TypeScript</div>
          </div>
          <div className="tech-badge">
            <div className="tech-head">
              <Icon>
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
              </Icon>
              <span className="tech-label">Database</span>
            </div>
            <div className="tech-value">MySQL</div>
          </div>
          <div className="tech-badge">
            <div className="tech-head">
              <Icon>
                <path
                  d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"
                  fill="currentColor"
                />
              </Icon>
              <span className="tech-label">AI</span>
            </div>
            <div className="tech-value">Google Gemini API</div>
          </div>
        </div>
      </section>

      <section>
        <h2>
          <span className="h2-icon">
            <Icon>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </Icon>
          </span>
          The developer
        </h2>
        <div className="dev-card">
          <img
            className="dev-avatar"
            src="/images/photo.jpg"
            alt="Sabrina Hania"
          />
          <div>
            <h3 className="dev-name">Sabrina Hania</h3>
            <p className="dev-role">
              Full Stack Web Developer student at John Bryce
            </p>
            <p className="dev-bio">
              This application is the final project of the course.
            </p>
            <div className="social-links">
              <a
                className="social-btn"
                href="https://github.com/sabrina-fullstack"
                target="_blank"
                rel="noreferrer"
              >
                <Icon>
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </Icon>
                github.com/sabrina-fullstack
              </a>
              <a
                className="social-btn"
                href="https://www.linkedin.com/in/sabrina-hania-8a625553/"
                target="_blank"
                rel="noreferrer"
              >
                <Icon>
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </Icon>
                linkedin.com/in/sabrina-hania-8a625553
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
