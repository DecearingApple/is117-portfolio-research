import React from "react";

const projects = [
  {
    number: "01",
    type: "Individual course project",
    title: "MASSIV shirt storefront",
    image: "images/massiv-project.png",
    imageAlt: "Screenshot of the live MASSIV T-shirt storefront",
    audience:
      "A shopper looking at a plain T-shirt and wanting to select a size before adding it to a demo bag.",
    contribution:
      "I chose the outdoor-summer audience and brand direction, requested the retail-inspired look, and decided how the size and price information should be presented. The main site is a classroom demo with no checkout or backend.",
    decision:
      "I compared an outdoor-story-first presentation with a product-details-first version. I chose the price-and-size-first Version B as the launch direction; it remains a separate preview while the main site is unchanged.",
    ai:
      "AI implemented the product-page markup and styling, size selector and demo bag, and the separate preview's fictional checkout, local storage, and browser tests. I chose the direction and reviewed the suggestions; retailer observations are distinguished from fictional product details.",
    checks: [
      "Choosing a size adds the selected size to the demo bag.",
      "Submitting without a size shows an accessible validation message.",
      "The separate preview offers fake checkout and browser-local order history. A classmate compared the layouts but did not confirm checkout persistence.",
    ],
    demo: "https://decearingapple.github.io/is117-brand-studio-project/",
    version: "https://decearingapple.github.io/is117-brand-studio-project/store-001-review/index.html?version=everyday&rev=20261211",
    versionLabel: "Version B preview",
    source: "https://github.com/DecearingApple/is117-brand-studio-project",
    pending:
      "Version B is the chosen preview, not the published main storefront. Checkout is fictional; a classmate has not confirmed order persistence.",
  },
  {
    number: "02",
    type: "Group course project",
    title: "Weekly meal-prep planner",
    image: "images/meal-prep-preview.png",
    imageAlt: "Screenshot of the group meal-prep project's Version B page",
    audience:
      "Someone planning meals for the week who wants to narrow choices and understand a five-meal plan.",
    contribution:
      "I personally developed Version B's filter-first interaction, including dietary and macro filters, the ingredient dialog, and the five-meal progress and pricing summary. Our group chose Version A for the final demonstration; the overall site is shared team work.",
    decision:
      "Version A asks shoppers to choose a five-meal plan and dietary lane before selecting qualifying meals. Version B starts with the menu: shoppers combine filters, inspect ingredients, and choose five meals. The team chose A because its guided flow felt clearer; this is a design judgment, not a controlled comparison.",
    ai:
      "AI helped structure research and compare the approaches. I checked cited observations against original sources and treated persona details, nutrition, prices, discounts, and cutoff values as hypotheses or demo data. Suggestions were reviewed with my teammate.",
    checks: [
      "At 375px, filters changed the visible menu and five distinct selections enabled review and the sample discount.",
      "Dialogs opened and closed with Escape while returning focus; a saved quote restored after reload and Clear Saved Quote removed it.",
      "A nickname containing markup rendered as text. These were prototype checks, not a user study or real-device test.",
    ],
    demo: "https://nsmadda11-alt.github.io/group-business---meal-prep/",
    alternative: "https://nsmadda11-alt.github.io/group-business---meal-prep/version-a.html",
    version: "https://nsmadda11-alt.github.io/group-business---meal-prep/version-b.html",
    source: "https://github.com/nsmadda11-alt/group-business---meal-prep",
    decisionSource: "https://github.com/nsmadda11-alt/group-business---meal-prep/blob/main/IMPROVE.md",
    notes: "weekly-meal-prep.html",
    pending:
      "The team may continue changing the project. An outside-peer walkthrough and same-task A/B comparison remain pending.",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <figure className="project-image">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <figcaption>{project.number} / {project.type}</figcaption>
      </figure>
      <div className="project-copy">
        <p className="eyebrow">{project.type}</p>
        <h3>{project.title}</h3>
        <dl className="case-details">
          <div>
            <dt>Audience and task</dt>
            <dd>{project.audience}</dd>
          </div>
          <div>
            <dt>My contribution</dt>
            <dd>{project.contribution}</dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>{project.decision}</dd>
          </div>
          <div>
            <dt>AI and checks</dt>
            <dd>{project.ai}</dd>
          </div>
        </dl>
        <ul className="check-list">
          {project.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
        {project.pending && <p className="status-note">{project.pending}</p>}
        <div className="project-links">
          <a href={project.demo}>Live project</a>
          {project.alternative && <a href={project.alternative}>Version A</a>}
          {project.version && <a href={project.version}>{project.versionLabel || "My Version B"}</a>}
          <a href={project.source}>GitHub source</a>
          {project.decisionSource && <a href={project.decisionSource}>Team version choice</a>}
          {project.notes && <a href={project.notes}>Project process notes</a>}
        </div>
      </div>
    </article>
  );
}

function MaterialsSection() {
  return (
    <section className="section wrap materials-section" aria-labelledby="materials-title">
      <div className="section-heading">
        <p className="eyebrow">Professional materials</p>
        <h2 id="materials-title">Profiles and résumé</h2>
      </div>
      <div className="material-links">
        <a href="resume.html">Résumé draft <span aria-hidden="true">↗</span></a>
        <a href="https://github.com/DecearingApple">GitHub profile <span aria-hidden="true">↗</span></a>
        <a href="https://www.linkedin.com/in/sebastian-hernandez-737510440/">LinkedIn profile <span aria-hidden="true">↗</span></a>
        <p className="status-note">
          Résumé is a draft and will be updated as my experience grows.
        </p>
      </div>
    </section>
  );
}

export default function App({ layout = "project-first" }) {
  const isResumeFirst = layout === "resume-first";

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top">
          <span aria-hidden="true">SH</span>
          <span>Sebastian Hernandez</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#process">Process</a>
          <a href="career-research.html">Research</a>
          <a href={isResumeFirst ? "index.html" : "resume-first.html"}>
            {isResumeFirst ? "Project-first version" : "Compare layouts"}
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Student · Web projects · SDE internships</p>
            <h1>Building useful things, learning by making.</h1>
            <p className="hero-summary">
              I study web development through IS117 coursework and enjoy
              building interactive projects, especially games. I’m looking
              for a software development engineering internship where I can
              keep learning through building, testing, and improving software.
            </p>
            <div className="hero-links">
              <a className="button button-primary" href="#work">Explore my work</a>
              <a className="text-link" href="https://www.linkedin.com/in/sebastian-hernandez-737510440/">
                Contact me on LinkedIn
              </a>
            </div>
          </div>
          <aside className="hero-note" aria-label="Portfolio focus">
            <p className="eyebrow">Current focus</p>
            <p className="focus-role">Software development<br />engineering intern</p>
            <p className="muted">
              Interactive web projects, clear explanations, and honest evidence
              of what I have built so far.
            </p>
          </aside>
        </section>

        {isResumeFirst && <MaterialsSection />}

        <section className="section wrap" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">Selected course projects</p>
            <h2 id="work-title">Work in progress, shown clearly.</h2>
            <p className="section-intro">
              These are course projects, not employment. Each story links to
              the working site and source so you can verify the details.
            </p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </section>

        {!isResumeFirst && <MaterialsSection />}

        <section className="section approach-section" id="approach" aria-labelledby="approach-title">
          <div className="wrap approach-grid">
            <div>
              <p className="eyebrow">Brand direction · Creator</p>
              <h2 id="approach-title">Original work, explained honestly.</h2>
            </div>
            <div className="approach-copy">
              <p>
                My portfolio uses the Creator archetype to foreground things
                I make and the choices behind them. The tone is curious,
                direct, and evidence-led rather than self-promotional.
              </p>
              <p>
                I built both project stories with one reusable React{" "}
                <code>ProjectCard</code> component, so the same structure can
                present different work consistently. In the MASSIV demo, the
                selected shirt size is state: changing it changes which size
                the demo bag receives.
              </p>
              <p>
                I use a restrained ink-and-paper palette, a cobalt accent,
                readable sans-serif type, and project images. Both layouts keep
                project evidence, profiles, and process links available on
                phone and desktop.
              </p>
              <a className="text-link" href="plan.html">Read the portfolio plan</a>
            </div>
          </div>
        </section>

        <section className="section process-section" id="process" aria-labelledby="process-title">
          <div className="wrap process-grid">
            <div>
              <p className="eyebrow">Improve · Peer feedback</p>
              <h2 id="process-title">Make the work easy to verify.</h2>
            </div>
            <div className="process-copy">
              <p className="feedback-summary">
                A classmate preferred the résumé-first layout and asked for
                clearer explanations of AI’s role in MASSIV and the differences
                between the meal-prep versions.
              </p>
              <p>
                I clarified both stories and chose the résumé-first portfolio.
                In a retest, the classmate said the explanations were clearer
                and checked the meal-prep code. In a later follow-up, they
                reported viewing my LinkedIn profile and suggested adding
                projects and experience as I gain them.
              </p>
              <div className="process-links">
                <a className="text-link" href="build.html">Build A/B and checks</a>
                <a className="text-link" href="improve.html">Improve and peer retest</a>
                <a className="text-link" href="plan.html#peer-feedback">Plan and feedback record</a>
                <a className="text-link" href="career-research.html#peer-review">Public review issues</a>
                <a className="text-link" href="https://github.com/DecearingApple/is117-portfolio-research">Portfolio source repository</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <p>Sebastian Hernandez · IS117 portfolio</p>
        <a href="https://www.linkedin.com/in/sebastian-hernandez-737510440/">Reach me on LinkedIn</a>
        <a href="plan.html">Process record</a>
      </footer>
    </>
  );
}
