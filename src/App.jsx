import { useState } from 'react'
import { analyzeScenario, exampleScenarios } from './analyzer'
import './App.css'

/* Main app component that handles user input and displays the ethics analysis. */
function App() {
  const [scenario, setScenario] = useState('')
  const [analysis, setAnalysis] = useState(null)

  /* Loads a preset example and immediately analyzes it for quick testing. */
  function handleExampleClick(example) {
    setScenario(example)
    setAnalysis(analyzeScenario(example))
  }

  /* Runs the local rules-based analyzer on the user's scenario text. */
  function handleAnalyze() {
    if (!scenario.trim()) {
      return
    }

    setAnalysis(analyzeScenario(scenario))
  }

  /* Clears the text area and removes the current results from the page. */
  function handleReset() {
    setScenario('')
    setAnalysis(null)
  }

  return (
    <div className="page-shell">
      <main className="app-card">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Beginner-Friendly Ethics Tool</p>
            <h1>Ethics Theory Analyzer</h1>
            <p className="hero-text">
              Compare moral examples through several ethical theories, then see which theory fits best
              and what kind of moral standing the scenario seems to emphasize.
            </p>
          </div>
          <div className="hero-note">
            <h2>Included theories</h2>
            <p>
              Anthropocentrism, Zoocentrism, Biocentrism, Ecocentrism, Utilitarianism,
              Deontological, Virtue, Rights Based, and Justice Based.
            </p>
          </div>
        </section>

        <section className="input-section">
          <label className="section-title" htmlFor="scenario-input">
            Enter a moral example
          </label>
          <textarea
            id="scenario-input"
            value={scenario}
            onChange={(event) => setScenario(event.target.value)}
            placeholder="Example: A company wants to destroy a wetland to build homes, but the land supports animals, plants, and the whole ecosystem."
            rows="7"
          />

          <div className="button-row">
            <button className="analyze-button" onClick={handleAnalyze}>
              Analyze Scenario
            </button>
            <button className="reset-button" onClick={handleReset}>
              Reset
            </button>
          </div>

          <div className="examples">
            <p className="examples-title">Example scenarios</p>
            <div className="example-buttons">
              {exampleScenarios.map((example, index) => (
                <button
                  key={example}
                  className="example-button"
                  onClick={() => handleExampleClick(example)}
                >
                  Scenario {index + 1}
                </button>
              ))}
            </div>
          </div>
        </section>

        {analysis && (
          <>
            <section className="summary-grid">
              <article className="panel highlight-panel">
                <p className="mini-label">Best-Fit Theory</p>
                <h2>{analysis.bestFit.name}</h2>
                <p>{analysis.bestFit.reason}</p>
              </article>

              <article className="panel highlight-panel soft-tone">
                <p className="mini-label">Primary Moral Standing</p>
                <h2>{analysis.moralStanding.name}</h2>
                <p>{analysis.moralStanding.basis}</p>
              </article>
            </section>

            <section className="results-grid">
              <article className="panel theory-panel">
                <div className="panel-heading">
                  <h2>Ethical Theory Analysis</h2>
                  <p>
                    Each theory is scored by local rules that look for ideas in your scenario such as
                    duties, rights, pain, sentience, life, and ecosystems.
                  </p>
                </div>

                <div className="theory-list">
                  {analysis.theories.map((theory) => (
                    <div key={theory.name} className="theory-item">
                      <div className="theory-header">
                        <div>
                          <h3>{theory.name}</h3>
                          <p className="theory-summary">{theory.summary}</p>
                        </div>
                        <span className="score-badge">Score: {theory.score}</span>
                      </div>
                      <p>{theory.application}</p>
                      <p>
                        <strong>Moral standing:</strong> {theory.moralStanding}
                      </p>
                      <p>
                        <strong>How it grants standing:</strong> {theory.standingBasis}
                      </p>
                      <p>
                        <strong>Matched clues:</strong>{' '}
                        {theory.matches.length > 0 ? theory.matches.join(', ') : 'No strong keywords found.'}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="side-column">
                <section className="panel">
                  <div className="panel-heading">
                    <h2>Moral Standing Categories</h2>
                    <p>These categories show what kind of beings or systems the scenario appears to focus on.</p>
                  </div>

                  <div className="standing-list">
                    {analysis.standingOptions.map((standing) => (
                      <div
                        key={standing.name}
                        className={`standing-item ${standing.name === analysis.moralStanding.name ? 'standing-item-active' : ''}`}
                      >
                        <div className="standing-top-row">
                          <h3>{standing.name}</h3>
                          <span className="standing-score">{standing.score}</span>
                        </div>
                        <p>{standing.basis}</p>
                        <p>
                          <strong>Matched clues:</strong>{' '}
                          {standing.matches.length > 0 ? standing.matches.join(', ') : 'None found'}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="panel">
                  <div className="panel-heading">
                    <h2>How Theories Ground Moral Standing</h2>
                    <p>
                      This chart explains the idea each theory uses to decide who or what morally counts.
                    </p>
                  </div>

                  <div className="standing-map">
                    {analysis.standingMap.map((entry) => (
                      <div key={entry.theory} className="map-item">
                        <h3>{entry.theory}</h3>
                        <p>
                          <strong>Standing includes:</strong> {entry.moralStanding}
                        </p>
                        <p>
                          <strong>Basis:</strong> {entry.basis}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </article>
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default App
