import React, { useEffect, useRef, useState } from "react";
import "./features.scss";


const STEPS = [
  {
    step: "STEP 1",
    icon: "⚡",
    title: "Learn by Solving",
    desc: "500+ algorithmic challenges with editorial hints. Practice DSA the right way, at your own pace.",
  },
  {
    step: "STEP 2",
    icon: "👥",
    title: "Build with a Team",
    desc: "Form teams of 2–8 developers. Get role-based access and real team workspaces with version control.",
  },
  {
    step: "STEP 3",
    icon: "🚀",
    title: "Ship & Get Hired",
    desc: "Every project you ship is auto-verified on your public portfolio. Recruiters can see live previews.",
  },
];


const CODE_LINES = [
  { ln: "1",  txt: "function fibonacci(n) {",          indent: 0, hi: false },
  { ln: "2",  txt: "  if (n <= 1) return n;",          indent: 1, hi: false },
  { ln: "3",  txt: "  let a = 0, b = 1;",              indent: 1, hi: false },
  { ln: "4",  txt: "  for (let i = 2; i <= n; i++) {", indent: 1, hi: true  },
  { ln: "5",  txt: "    let temp = a + b;",            indent: 2, hi: true  },
  { ln: "6",  txt: "    a = b;",                       indent: 2, hi: true  },
  { ln: "7",  txt: "    b = temp;",                    indent: 2, hi: true  },
  { ln: "8",  txt: "  }",                              indent: 1, hi: false },
  { ln: "9",  txt: "  return b;",                      indent: 1, hi: false },
  { ln: "10", txt: "}",                                indent: 0, hi: false },
];

const TEST_CASES = [
  { input: "fibonacci(10)", expected: "55", status: "pass" },
  { input: "fibonacci(0)",  expected: "0",  status: "pass" },
  { input: "fibonacci(1)",  expected: "1",  status: "pass" },
  { input: "fibonacci(20)", expected: "6765", status: "running" },
];


const DEPLOY_STEPS = [
  { id: "build",  label: "Build",       icon: "🔨", status: "done",    time: "12s" },
  { id: "test",   label: "Tests",       icon: "✅", status: "done",    time: "28s" },
  { id: "lint",   label: "Lint & Type", icon: "🔍", status: "done",    time: "6s"  },
  { id: "deploy", label: "Deploy",      icon: "🚀", status: "active",  time: "..."  },
  { id: "cdn",    label: "CDN Flush",   icon: "🌐", status: "pending", time: "--"  },
];


const COMMITS = [
  { avatar: "A", name: "arjun_dev",   msg: "feat: add Fibonacci memoization",  time: "2m ago",  branch: "main"    },
  { avatar: "P", name: "priya.codes", msg: "fix: edge case n=0 returns wrong", time: "14m ago", branch: "fix/fib" },
  { avatar: "R", name: "rahul_cse",   msg: "chore: update test runner config", time: "1h ago",  branch: "main"    },
];

const PR_ITEMS = [
  { id: "#42", title: "Optimize DP table for large n",     status: "review",  author: "P" },
  { id: "#41", title: "Add iterative + recursive variants", status: "merged",  author: "A" },
  { id: "#40", title: "Deploy preview: Fibonacci API",      status: "preview", author: "R" },
];


function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

export default function Features() {
  const [stepsRef, stepsVis]   = useInView();
  const [arenaRef, arenaVis]   = useInView();
  const [collabRef, collabVis] = useInView();
  const [deployAnim, setDeployAnim] = useState(false);

  useEffect(() => {
    if (collabVis) {
      const t = setTimeout(() => setDeployAnim(true), 600);
      return () => clearTimeout(t);
    }
  }, [collabVis]);

  return (
    <section className="features">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="features__header">
        <h2 className="features__title">
          One platform.<br />
          <span className="features__title--accent">The full journey</span><br />
          from student to engineer.
        </h2>
        <p className="features__subtitle">
          Most students can solve problems in isolation. What they can't do is build
          real systems with a real team under real constraints. That's exactly what
          Colloabuilder is built for.
        </p>
      </div>

      {/* ── Step cards ─────────────────────────────────────────── */}
      <div
        ref={stepsRef}
        className={`features__steps ${stepsVis ? "is-visible" : ""}`}
      >
        {STEPS.map((s, i) => (
          <div
            className="step-card"
            key={s.step}
            style={{ animationDelay: `${i * 0.12}s` }}
          >
            <div className="step-card__top">
              <span className="step-card__icon">{s.icon}</span>
              <span className="step-card__step">{s.step}</span>
            </div>
            <h3 className="step-card__title">{s.title}</h3>
            <p className="step-card__desc">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* ── Practice Arena ─────────────────────────────────────── */}
      <div
        ref={arenaRef}
        className={`features__block features__block--arena ${arenaVis ? "is-visible" : ""}`}
      >
        {/* Left text */}
        <div className="block__text">
          <div className="block__badge">
            <span className="badge-dot" />
            CORE MODULE 01
          </div>
          <h2 className="block__heading">
            Solve with purpose.<br />Build with data.
          </h2>
          <p className="block__body">
            The Practice Arena transforms theory into measurable skill. Solve data
            structures challenges, then immediately apply those patterns in your
            team's live projects.
          </p>
          <ul className="block__bullets">
            <li>500+ problems across DSA, System Design, and UI Engineering</li>
            <li>Built-in editor with real-time feedback and edge-case testing</li>
            <li>Automated ranking system — compete with peers worldwide</li>
          </ul>
          <button className="block__cta">ENTER PRACTICE ARENA →</button>
        </div>

        {/* Right: code editor mockup */}
        <div className="block__visual">
          <div className="editor-window">
            <div className="editor-titlebar">
              <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
              <span className="editor-filename">fibonacci.js</span>
              <span className="editor-lang">JavaScript</span>
            </div>
            <div className="editor-body">
              <div className="editor-code">
                {CODE_LINES.map((l) => (
                  <div key={l.ln} className={`code-line ${l.hi ? "code-line--hi" : ""}`}>
                    <span className="code-ln">{l.ln}</span>
                    <span
                      className="code-txt"
                      style={{ paddingLeft: `${l.indent * 14}px` }}
                      dangerouslySetInnerHTML={{ __html: colorize(l.txt) }}
                    />
                  </div>
                ))}
              </div>
              <div className="editor-tests">
                <p className="tests-label">Test Results</p>
                {TEST_CASES.map((t) => (
                  <div key={t.input} className={`test-row test-row--${t.status}`}>
                    <span className="test-status-icon">
                      {t.status === "pass" ? "✓" : t.status === "running" ? "◌" : "✗"}
                    </span>
                    <span className="test-input">{t.input}</span>
                    <span className="test-expected">→ {t.expected}</span>
                    <span className={`test-badge test-badge--${t.status}`}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Real Engineering / Collab + Deploy ─────────────────── */}
      <div
        ref={collabRef}
        className={`features__block features__block--collab ${collabVis ? "is-visible" : ""}`}
      >
        {/* Left: collab + deploy visual */}
        <div className="block__visual block__visual--collab">
          {/* Git commit feed */}
          <div className="collab-window collab-window--commits">
            <div className="editor-titlebar">
              <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
              <span className="editor-filename">Alpha Battlezone</span>
              <span className="collab-branch-badge">main</span>
            </div>
            <div className="commit-feed">
              <p className="commit-feed__label">Recent Commits</p>
              {COMMITS.map((c, i) => (
                <div
                  className="commit-row"
                  key={i}
                  style={{ animationDelay: collabVis ? `${i * 0.15}s` : "0s" }}
                >
                  <span className="commit-avatar">{c.avatar}</span>
                  <div className="commit-info">
                    <span className="commit-msg">{c.msg}</span>
                    <span className="commit-meta">{c.name} · {c.time}</span>
                  </div>
                  <span className="commit-branch">{c.branch}</span>
                </div>
              ))}
            </div>
            <div className="pr-list">
              <p className="pr-list__label">Pull Requests</p>
              {PR_ITEMS.map((pr) => (
                <div className="pr-row" key={pr.id}>
                  <span className="pr-id">{pr.id}</span>
                  <span className="pr-title">{pr.title}</span>
                  <span className={`pr-status pr-status--${pr.status}`}>{pr.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deploy pipeline */}
          <div className={`deploy-panel ${deployAnim ? "deploy-panel--active" : ""}`}>
            <div className="deploy-panel__header">
              <span className="deploy-panel__icon">🚀</span>
              <div>
                <p className="deploy-panel__title">Deployment Pipeline</p>
                <p className="deploy-panel__sub">colloabuilder.dev · Preview #42</p>
              </div>
              <span className="deploy-live-badge">LIVE</span>
            </div>
            <div className="deploy-steps">
              {DEPLOY_STEPS.map((d, i) => (
                <div
                  key={d.id}
                  className={`deploy-step deploy-step--${d.status}`}
                  style={{ animationDelay: deployAnim ? `${i * 0.18}s` : "0s" }}
                >
                  <span className="deploy-step__icon">{d.icon}</span>
                  <span className="deploy-step__label">{d.label}</span>
                  <span className="deploy-step__time">{d.time}</span>
                  <span className="deploy-step__dot" />
                </div>
              ))}
            </div>
            <div className="deploy-url">
              <span className="deploy-url__label">Preview URL</span>
              <span className="deploy-url__val">https://pr-42.colloabuilder.dev</span>
              <button className="deploy-url__copy">Copy</button>
            </div>
          </div>
        </div>

        {/* Right text */}
        <div className="block__text">
          <div className="block__badge">
            <span className="badge-dot" />
            CORE MODULE 02
          </div>
          <h2 className="block__heading">
            Real engineering.<br />Real collaboration.
          </h2>
          <p className="block__body">
            Every project gets a full professional environment — issue trackers, pull
            requests, file trees, and deployment previews — all in your browser.
          </p>
          <ul className="block__bullets">
            <li>Git-integrated version control for seamless team merging</li>
            <li>Peer code reviews to improve project quality and learning</li>
            <li>Role-specific access controls for project management</li>
            <li>Automated CI/CD pipeline with live preview deployments</li>
            <li>One-click deploy to CDN with instant rollback support</li>
          </ul>
          <button className="block__cta">EXPLORE WORKSPACES →</button>
        </div>
      </div>
    </section>
  );
}


function colorize(txt) {
  return txt
    .replace(/\b(function|return|let|const|for|if|of)\b/g, '<span class="kw">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="num">$1</span>')
    .replace(/(\/\/.*)/g,  '<span class="comment">$1</span>');
}