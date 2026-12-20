import './App.css'

const roadmap = [
  {
    number: '01',
    title: 'Report an item',
    detail: 'A clear, privacy-conscious way to share what was lost or found.',
  },
  {
    number: '02',
    title: 'Find a possible match',
    detail: 'Useful suggestions that help people spot a likely connection.',
  },
  {
    number: '03',
    title: 'Arrange a safe handover',
    detail: 'A private, human-confirmed path to getting belongings home.',
  },
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="LautaDo home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M7.5 16.2 13 21.7 24.5 10.2"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 2.8 19.7 5l4.3-.1 1.6 4 3.1 2.9-.9 4.2.9 4.2-3.1 2.9-1.6 4-4.3-.1-3.7 2.2-3.7-2.2-4.3.1-1.6-4-3.1-2.9.9-4.2-.9-4.2 3.1-2.9 1.6-4 4.3.1L16 2.8Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                opacity=".38"
              />
            </svg>
          </span>
          <span className="brand-word">LautaDo</span>
        </a>

        <span className="community-label">
          <span className="community-dot" />
          An independent PSIT community project
        </span>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">LOST &amp; FOUND · PSIT KANPUR</p>
            <h1 id="hero-title">
              A lost thing
              <br />
              deserves a way <span>back.</span>
            </h1>
            <p className="hero-description">
              LautaDo is being built to help people connected to PSIT Kanpur
              reconnect with the belongings they have lost — through a
              thoughtful, community-led process.
            </p>
            <div className="status-line">
              <span className="status-indicator" />
              <span>First release in development</span>
            </div>
          </div>

          <aside className="roadmap-card" aria-labelledby="roadmap-title">
            <div className="card-topline">
              <span className="card-kicker">THE PLAN</span>
              <span className="card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 18.5 9.2 14l3.1 2.8L19 8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14.5 8H19v4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <h2 id="roadmap-title">A little progress at a time.</h2>
            <p className="card-intro">
              The first version is being shaped around three simple steps.
            </p>

            <ol className="roadmap-list">
              {roadmap.map((item) => (
                <li className="roadmap-item" key={item.number}>
                  <span className="roadmap-number">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <span className="roadmap-state">Planned</span>
                </li>
              ))}
            </ol>

            <div className="card-note">
              <span className="note-mark" aria-hidden="true">i</span>
              <p>
                This preview is a project scaffold. Reports, accounts,
                matching and claims are not available yet.
              </p>
            </div>
          </aside>
        </section>

        <section className="principles" aria-label="Project principles">
          <div className="principle">
            <span className="principle-number">01</span>
            <span>Privacy by default</span>
          </div>
          <div className="principle">
            <span className="principle-number">02</span>
            <span>People-confirmed recovery</span>
          </div>
          <div className="principle">
            <span className="principle-number">03</span>
            <span>Community operated</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Made with care for the PSIT community.</span>
        <span>LautaDo is independent and is not an official PSIT service.</span>
      </footer>
    </div>
  )
}

export default App
