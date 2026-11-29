import './QEAgentTeam.css'

const agents = [
  {
    number: '01',
    name: 'Requirements Analyst',
    responsibility: 'Interprets requirements, identifies ambiguity, risks and missing acceptance criteria.',
  },
  {
    number: '02',
    name: 'Test Designer',
    responsibility: 'Turns approved analysis into scenarios, test cases, coverage and test data.',
  },
  {
    number: '03',
    name: 'Test Execution',
    responsibility: 'Runs authorised tests, gathers evidence and reports outcomes and anomalies.',
  },
  {
    number: '04',
    name: 'AI Evaluation',
    responsibility: 'Assesses AI behaviour, factuality, consistency, safety and adherence to expected outcomes.',
  },
]

const gates = [
  ['01', 'Requirements interpretation', 'Human reviews material assumptions, ambiguity and business meaning.'],
  ['02', 'Test design approval', 'Human checks risk coverage, testability and whether the proposed tests are appropriate.'],
  ['03', 'Execution authority', 'Routine approved tests may run autonomously; destructive or consequential actions require explicit authorisation.'],
  ['04', 'Quality assessment', 'Human reviews evidence, residual risk and decides whether the outcome can be accepted.'],
]

export function QEAgentTeam() {
  return (
    <section className="content-section qe-agent-team-section" id="qe-agent-team">
      <div className="section-heading">
        <div>
          <span className="eyebrow">07 / MULTI-AGENT QUALITY ENGINEERING</span>
          <h2>A team of specialist agents. One accountable workflow.</h2>
        </div>
        <p>
          A new standalone experiment in coordinating specialist AI agents for
          Quality Engineering. The design puts a central Orchestrator between
          the human and every specialist: agents return work to the Orchestrator,
          which manages context, decisions, hand-offs and human approval gates.
        </p>
      </div>

      <div className="qe-project-intro">
        <div>
          <span className="system-status status-planned">PROTOTYPE IN PROGRESS</span>
          <h3>From a single local agent to a coordinated QE team.</h3>
          <p>
            The first implementation is being developed as a separate project,
            <code> qe-agent-team</code>, using VS Code custom agents and a local
            Qwen 3.5 4B model served by Magnitude on an M4 Mac mini. QualityPeople
            is the initial application under test; the framework is intended to
            remain reusable for other applications.
          </p>
        </div>
        <div className="qe-project-facts">
          <div><span>INITIAL MODEL</span><strong>Qwen 3.5 4B · local</strong></div>
          <div><span>MODEL SERVING</span><strong>Magnitude</strong></div>
          <div><span>DEVELOPMENT</span><strong>VS Code · custom agents</strong></div>
          <div><span>FIRST APPLICATION</span><strong>QualityPeople</strong></div>
        </div>
      </div>

      <div className="qe-architecture" aria-label="Human-in-the-loop QE agent architecture">
        <div className="qe-human-node">
          <span className="qe-node-kicker">HUMAN OVERSIGHT</span>
          <h3>Human QA professional</h3>
          <p>Sets direction · supplies context · reviews · approves · owns quality decisions</p>
        </div>
        <div className="qe-flow-arrow" aria-hidden="true">↕</div>
        <div className="qe-orchestrator-node">
          <span className="qe-node-kicker">CENTRAL COORDINATION</span>
          <h3>QE Orchestrator</h3>
          <p>Owns workflow, delegates tasks, manages shared context, validates hand-offs, routes questions and enforces approval gates.</p>
          <strong>All agent-to-agent communication passes through the Orchestrator.</strong>
        </div>
        <div className="qe-flow-caption">Requests, results, questions and hand-offs all return through central coordination</div>
        <div className="qe-agent-grid">
          {agents.map((agent) => (
            <article className="qe-agent-card" key={agent.number}>
              <span className="qe-agent-number">{agent.number}</span>
              <h4>{agent.name}</h4>
              <p>{agent.responsibility}</p>
            </article>
          ))}
        </div>
        <div className="qe-shared-context">
          <strong>Shared context, artefacts and audit trail</strong>
          <span>Versioned outputs · traceable decisions · status · evidence · approvals</span>
        </div>
        <div className="qe-flow-arrow" aria-hidden="true">↓</div>
        <div className="qe-outcome-node">
          <span className="qe-node-kicker">QUALITY ENGINEERING OUTCOMES</span>
          <h3>Traceable analysis, test designs, execution evidence and AI evaluations</h3>
        </div>
      </div>

      <div className="qe-human-gates">
        <div className="qe-subheading">
          <span className="eyebrow">HUMAN-IN-THE-LOOP WORKFLOW</span>
          <h3>Where human judgement is required</h3>
          <p>Human review is focused at meaningful decision points—not inserted after every routine agent action.</p>
        </div>
        <div className="qe-gate-grid">
          {gates.map(([number, title, description]) => (
            <article className="qe-gate-card" key={number}>
              <span>{number}</span>
              <h4>{title}</h4>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="qe-feedback-note">
          <strong>Feedback loops:</strong> if an agent finds missing information, an incomplete test design or unexpected execution behaviour, it reports the issue to the Orchestrator. The Orchestrator decides whether to reassign work, request human clarification or return to an earlier stage. Specialists do not bypass central coordination.
        </p>
      </div>

      <div className="qe-first-agent">
        <div>
          <span className="eyebrow">FIRST WORKING PROTOTYPE</span>
          <h3>Requirements Analyst: first local run completed.</h3>
          <p>
            The first custom VS Code agent was defined and run against a
            hypothetical QualityPeople contact-form requirement using the
            local Qwen 3.5 4B model. It produced a structured ten-part analysis,
            identified missing acceptance criteria, raised security and privacy
            questions, and returned a hand-off summary.
          </p>
        </div>
        <div className="qe-run-result">
          <span className="system-status status-active">EXECUTION COMPLETED</span>
          <strong>10-part analysis</strong>
          <span>Testability verdict: NOT READY</span>
          <span>Human clarification questions identified</span>
        </div>
      </div>

      <div className="qe-lessons-grid">
        <article className="architecture-note">
          <span className="eyebrow">WHAT WORKED</span>
          <h3>It challenged an underspecified requirement.</h3>
          <p>
            The local agent identified absent field definitions, validation
            rules, routing behaviour, failure handling and data-protection
            expectations rather than inventing a complete specification.
          </p>
        </article>
        <article className="architecture-note">
          <span className="eyebrow">WHAT NEEDS REFINEMENT</span>
          <h3>Separate requirements from recommendations.</h3>
          <p>
            The first output sometimes promoted plausible assumptions and
            generic suggestions too readily. Further evaluation will strengthen
            evidence discipline, distinguish applicable obligations from
            examples, and make uncertainty explicit.
          </p>
        </article>
        <article className="architecture-note">
          <span className="eyebrow">NEXT MILESTONE</span>
          <h3>Prove the specialist before scaling the team.</h3>
          <p>
            Refine and repeat the Requirements Analyst evaluation, then build
            the Orchestrator foundation and introduce the remaining specialists
            incrementally. The multi-agent workflow and approval gates are
            architectural decisions; they are not yet implemented.
          </p>
        </article>
      </div>

      <div className="qe-heritage-panel">
        <span className="eyebrow">A LONG ARC IN ARTIFICIAL INTELLIGENCE</span>
        <h3>From CLIPS to coordinated AI agents.</h3>
        <p>
          My interest in AI began during computing studies in the late 1990s.
          I remember studying expert systems, neural networks, natural language
          processing, machine learning and fuzzy logic, and using CLIPS at
          Griffith College to build a practical expert-system exercise. I
          recall it may have involved cars, although the original assignment
          has not yet been identified.
        </p>
        <div className="qe-heritage-timeline">
          <div><span>1990s</span><strong>Symbolic AI and learning</strong><small>CLIPS · expert systems · neural networks · NLP · fuzzy logic</small></div>
          <div><span>2026</span><strong>Generative and agentic AI</strong><small>Local LLMs · orchestration · human oversight · AI evaluation</small></div>
        </div>
        <p className="qe-heritage-caveat">
          This is a personal learning thread, not a claim that the modern
          architecture is technically equivalent to a 1990s expert system.
          The original Griffith coursework and exact assignment remain to be
          recovered.
        </p>
      </div>

      <p className="qe-scope-note">
        <strong>Current scope:</strong> this is an early proof of concept. One
        local specialist agent has completed an initial run. The Orchestrator,
        remaining agents, shared state, formal evaluation suite and end-to-end
        workflow are planned work—not completed capabilities.
      </p>
    </section>
  )
}
