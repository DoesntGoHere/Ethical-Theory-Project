import { useState } from 'react'
import { analyzeScenario, exampleScenarios, glossaryEntries, scenarioTags } from './analyzer'
import './App.css'

const frameworkDescriptions = {
  Anthropocentrism: 'Human-centered value',
  Biocentrism: 'Intrinsic worth of living beings',
  Ecocentrism: 'Ecological integrity and relationships',
}

function App() {
  const [scenario, setScenario] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const helperCount = scenario.trim().split(/\s+/).filter(Boolean).length

  function runAnalysis(nextScenario, nextTags = selectedTags) {
    if (!nextScenario.trim()) {
      return
    }

    setIsLoading(true)

    window.setTimeout(() => {
      setAnalysis(analyzeScenario(nextScenario, nextTags))
      setIsLoading(false)
    }, 450)
  }

  function handleExampleClick(example) {
    setScenario(example)
    const inferredTags = scenarioTags.filter((tag) => example.toLowerCase().includes(tag.toLowerCase().split(' ')[0]))
    const nextTags = inferredTags.length > 0 ? inferredTags : ['Development', 'Biodiversity']
    setSelectedTags(nextTags)
    runAnalysis(example, nextTags)
  }

  function handleAnalyze() {
    runAnalysis(scenario)
  }

  function handleReset() {
    setScenario('')
    setSelectedTags([])
    setAnalysis(null)
    setIsLoading(false)
  }

  function toggleTag(tag) {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
    )
  }

  return (
    <div className="page-shell">
      <main className="site-frame">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Environmental Ethics Learning Tool</p>
            <h1>Analyze environmental dilemmas through competing moral frameworks.</h1>
            <p className="hero-lead">
              Explore how anthropocentric, biocentric, and ecocentric theories interpret the same
              environmental scenario, then see where they agree, where they conflict, and why.
            </p>
            <p className="hero-subtext">
              This tool is designed to help you understand why a theory applies, not simply to label
              a case with a single answer.
            </p>

            <div className="hero-pill-row">
              <div className="hero-pill">
                <span className="pill-kicker">Frameworks</span>
                <strong>Anthropocentrism, Biocentrism, Ecocentrism</strong>
              </div>
              <div className="hero-pill">
                <span className="pill-kicker">Focus</span>
                <strong>Standing, principles, tradeoffs, and reasoning transparency</strong>
              </div>
            </div>
          </div>

          <aside className="hero-aside">
            <div className="hero-aside-card">
              <p className="mini-label">How To Use It</p>
              <h2>Describe a real environmental conflict.</h2>
              <p>
                Include the ecosystem, affected beings, human interests, and the type of harm or
                development pressure involved. The clearer the case, the more instructive the
                framework comparison becomes.
              </p>
            </div>

            <div className="hero-landscape" aria-hidden="true">
              <div className="landscape-haze" />
              <div className="landscape-ridge ridge-back" />
              <div className="landscape-ridge ridge-mid" />
              <div className="landscape-ridge ridge-front" />
              <div className="landscape-water" />
            </div>
          </aside>
        </section>

        <section className="content-grid">
          <div className="main-column">
            <section className="card input-card">
              <div className="section-heading">
                <div>
                  <p className="mini-label">Scenario Builder</p>
                  <h2>Frame the environmental problem clearly.</h2>
                </div>
                <p className="section-copy">
                  Describe the scenario, the affected beings, the ecosystem, the human interests at
                  stake, and the kind of environmental harm or preservation issue involved.
                </p>
              </div>

              <label className="input-label" htmlFor="scenario-input">
                Scenario description
              </label>
              <textarea
                id="scenario-input"
                value={scenario}
                onChange={(event) => setScenario(event.target.value)}
                placeholder="Example: A company proposes clearing wetlands for a logistics hub that would create jobs, but the site filters water, buffers storms, shelters migratory birds, and supports nearby fishing communities."
                rows="8"
              />

              <div className="helper-row">
                <p>
                  Helpful prompts: who benefits, who is harmed, which species or habitats are at risk,
                  what ecological relationships may be disrupted, and whether future generations bear
                  the cost.
                </p>
                <span>{helperCount} words</span>
              </div>

              <div className="tag-block">
                <div className="tag-heading-row">
                  <h3>Optional scenario tags</h3>
                  <p>Use tags to clarify the kind of environmental conflict you want the analysis to notice.</p>
                </div>
                <div className="tag-grid">
                  {scenarioTags.map((tag) => {
                    const active = selectedTags.includes(tag)

                    return (
                      <button
                        key={tag}
                        type="button"
                        className={`tag-chip ${active ? 'tag-chip-active' : ''}`}
                        onClick={() => toggleTag(tag)}
                      >
                        {tag}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="action-row">
                <button type="button" className="primary-button" onClick={handleAnalyze} disabled={isLoading}>
                  {isLoading ? 'Analyzing scenario...' : 'Analyze Scenario'}
                </button>
                <button type="button" className="secondary-button" onClick={handleReset}>
                  Reset
                </button>
              </div>

              <div className="examples-block">
                <p className="examples-title">Example scenarios</p>
                <div className="example-list">
                  {exampleScenarios.map((example, index) => (
                    <button
                      key={example}
                      type="button"
                      className="example-card"
                      onClick={() => handleExampleClick(example)}
                    >
                      <span className="example-index">0{index + 1}</span>
                      <span>{example}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {!analysis && !isLoading && (
              <section className="card empty-state">
                <p className="mini-label">Awaiting Analysis</p>
                <h2>Enter a scenario to compare environmental ethics frameworks.</h2>
                <p>
                  Results will appear here as structured teaching cards, followed by a direct
                  comparison of how each framework interprets your exact case and a reasoning
                  breakdown showing which details shaped the analysis.
                </p>
              </section>
            )}

            {isLoading && (
              <section className="card loading-card">
                <p className="mini-label">Working Through The Case</p>
                <h2>Mapping the scenario across human, biological, and ecological concerns.</h2>
                <div className="loading-bars">
                  <span />
                  <span />
                  <span />
                </div>
              </section>
            )}

            {analysis && !isLoading && (
              <>
                <section className="card overview-card">
                  <div className="section-heading">
                    <div>
                      <p className="mini-label">Scenario Reading</p>
                      <h2>What the tool sees in your scenario</h2>
                    </div>
                    <p className="section-copy">{analysis.scenarioSummary}</p>
                  </div>

                  <div className="visualization-panel">
                    {analysis.visualization.map((item) => (
                      <div key={item.name} className="visual-row">
                        <div className="visual-labels">
                          <strong>{item.name}</strong>
                          <span>{frameworkDescriptions[item.name]}</span>
                        </div>
                        <div className="visual-bar-track">
                          <div className={`visual-bar visual-${item.name.toLowerCase()}`} style={{ width: `${item.percent}%` }} />
                        </div>
                        <span className="visual-score">{item.score}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="framework-grid">
                  {analysis.frameworks.map((framework) => (
                    <article key={framework.name} className="card framework-card">
                      <div className="framework-top">
                        <div>
                          <p className="mini-label">Ethical Framework</p>
                          <h2>{framework.name}</h2>
                        </div>
                        <span className="score-pill">Lens strength {framework.score}</span>
                      </div>

                      <div className="framework-section">
                        <h3>What receives moral standing</h3>
                        <p>{framework.standing}</p>
                      </div>

                      <div className="framework-section">
                        <h3>Central principle</h3>
                        <p>{framework.principle}</p>
                      </div>

                      <div className="framework-section emphasis-box">
                        <h3>Likely judgment</h3>
                        <p>{framework.judgment}</p>
                      </div>

                      <div className="framework-section">
                        <h3>Why this framework fits the scenario</h3>
                        <p>{framework.explanation}</p>
                      </div>

                      <div className="framework-section">
                        <h3>Most influential scenario elements</h3>
                        <div className="evidence-list">
                          {framework.evidence.length > 0 ? (
                            framework.evidence.map((entry) => (
                              <div key={`${framework.name}-${entry.key}`} className="evidence-item">
                                <strong>{entry.label}</strong>
                                <p>{entry.description}</p>
                                <span>{entry.matches.join(', ')}</span>
                              </div>
                            ))
                          ) : (
                            <p className="muted-copy">
                              Add more concrete environmental detail to strengthen the explanation for this lens.
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </section>

                <section className="card comparison-card">
                  <div className="section-heading">
                    <div>
                      <p className="mini-label">Framework Comparison</p>
                      <h2>How the moral frameworks diverge in this scenario</h2>
                    </div>
                    <p className="section-copy">{analysis.comparison.summary}</p>
                  </div>

                  <div className="comparison-grid">
                    {analysis.comparison.lines.map((line) => (
                      <article key={line.title} className="comparison-item">
                        <h3>{line.title}</h3>
                        <p>{line.text}</p>
                      </article>
                    ))}
                  </div>

                  <div className="tension-box">
                    <h3>Where the tension lies</h3>
                    <p>{analysis.comparison.tension}</p>
                  </div>
                </section>

                <section className="card reasoning-card">
                  <div className="section-heading">
                    <div>
                      <p className="mini-label">Reasoning Breakdown</p>
                      <h2>Why this answer was generated</h2>
                    </div>
                    <p className="section-copy">
                      These are the parts of your scenario that most strongly shaped the analysis.
                    </p>
                  </div>

                  <div className="reasoning-list">
                    {analysis.reasoningBreakdown.map((item) => (
                      <article key={item.label} className="reasoning-item">
                        <h3>{item.label}</h3>
                        <p>{item.description}</p>
                        <span>{item.evidence.join(', ')}</span>
                      </article>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>

          <aside className="side-column">
            <section className="card glossary-card">
              <div className="section-heading">
                <div>
                  <p className="mini-label">Learn The Concepts</p>
                  <h2>Environmental ethics glossary</h2>
                </div>
                <p className="section-copy">
                  Use this reference panel as you interpret the analysis and compare moral vocabularies.
                </p>
              </div>

              <div className="glossary-list">
                {(analysis?.glossary ?? glossaryEntries).map((entry) => (
                  <details key={entry.term} className="glossary-item">
                    <summary>{entry.term}</summary>
                    <p>{entry.summary}</p>
                    <p>{entry.detail}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="card notes-card">
              <p className="mini-label">Reading Guide</p>
              <h2>How to interpret the results</h2>
              <ul className="notes-list">
                <li>Anthropocentrism emphasizes human-centered value and asks how environmental change affects people, institutions, and future communities.</li>
                <li>Biocentrism highlights the intrinsic worth of living beings and resists reducing life to a mere resource.</li>
                <li>Ecocentrism focuses on ecosystems, species relationships, land health, and ecological integrity.</li>
                <li>The strongest framework is not always the only persuasive one; environmental ethics often involves genuine moral conflict.</li>
              </ul>
            </section>
          </aside>
        </section>
      </main>
    </div>
  )
}

export default App
