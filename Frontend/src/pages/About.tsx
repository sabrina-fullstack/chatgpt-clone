export default function About() {
  return (
    <main className="page about">
      <h1>About</h1>

      <section>
        <h2>The project</h2>
        <p>
          Chat Clone is a ChatGPT-style web application. You can hold a
          continuous conversation with an AI assistant: it answers in the same
          context, and the whole conversation stays on screen.
        </p>
        <ul>
          <li>Every conversation and message is saved in a MySQL database.</li>
          <li>Each message records who wrote it (user or assistant).</li>
          <li>The full history is sent to the AI with each new message.</li>
          <li>The "New chat" button starts a fresh conversation.</li>
          <li>The AI API key stays on the server, never in the browser.</li>
        </ul>
      </section>

      <section>
        <h2>Technologies</h2>
        <ul>
          <li>Frontend: React, TypeScript, Vite</li>
          <li>Backend: Node.js, Express, TypeScript</li>
          <li>Database: MySQL</li>
          <li>AI: Google Gemini API</li>
        </ul>
      </section>

                  <section>
        <h2>The developer</h2>
        <div className="developer">
          <img
            className="developer-photo"
            src="/images/photo.jpg"
            alt="Sabrina Hania"
          />
          <div>
            <p>
              Sabrina Hania, Full Stack Web Developer student at John Bryce.
              This application is the final project of the course.
            </p>
            <ul>
              <li>
                GitHub:{" "}
                <a
                  href="https://github.com/sabrina-fullstack"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/sabrina-fullstack
                </a>
              </li>
              <li>
                LinkedIn:{" "}
                <a
                  href="https://www.linkedin.com/in/sabrina-hania-8a625553/"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/sabrina-hania-8a625553
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}