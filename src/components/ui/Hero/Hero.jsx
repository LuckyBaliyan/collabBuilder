import React, { useEffect, useRef } from "react";
import "./hero.scss";

const Hero = () => {
  const floatRef = useRef(null);

  useEffect(() => {
    const cards = document.querySelectorAll(".float-card");
    cards.forEach((card, i) => {
      card.style.animationDelay = `${i * 0.3}s`;
    });
  }, []);

  return (
    <section className="hero">
      {/* Navbar */}
      <nav className="hero__nav">
        <div className="hero__nav-logo">
          <span className="logo-mark">C</span>
          <span className="logo-text">colloabuilder</span>
        </div>
        <ul className="hero__nav-links">
          <li>Products <span className="arrow">▾</span></li>
          <li>Features <span className="arrow">▾</span></li>
          <li>Plans <span className="arrow">▾</span></li>
          <li>About</li>
        </ul>
        <div className="hero__nav-actions">
          <button className="btn-login">Login</button>
          <button className="btn-start">Start Building</button>
        </div>
      </nav>

      {/* Background decorations */}
      <div className="hero__bg-orb hero__bg-orb--1" />
      <div className="hero__bg-orb hero__bg-orb--2" />

      {/* Main content */}
      <div className="hero__content">
        <p className="hero__eyebrow">MASTER YOUR CRAFT</p>
        <h1 className="hero__headline">
          WHERE STUDENTS<br />
          <span className="hero__headline--accent">MASTER</span> THE<br />
          ART OF ENGINEERING
        </h1>
        <button className="hero__cta">
          Join the Club →
        </button>
        <button className="hero__cta-secondary">
          Explore Live Projects
        </button>
      </div>

      {/* Floating decorative chips */}
      <div className="float-card float-card--learn">📚 LEARN</div>
      <div className="float-card float-card--internship">💼 INTERNSHIP</div>
      <div className="float-card float-card--rank">🏆 RANK</div>
      <div className="float-card float-card--practice">⚡ PRACTICE</div>
      <div className="float-card float-card--roadmap">🗺️ ROADMAP</div>
      <div className="float-card float-card--teams">👥 TEAMS</div>

      {/* Dashboard mockup */}
      <div className="hero__mockup" ref={floatRef}>
        <div className="mockup-window">
          <div className="mockup-titlebar">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="mockup-url">colloabuilder.dev/dashboard</span>
          </div>

          <div className="mockup-body">
            {/* Sidebar */}
            <div className="mockup-sidebar">
              <div className="sidebar-brand">Colloa builder</div>
              <p className="sidebar-section">PLATFORM</p>
              <ul>
                <li className="sidebar-item active">Overview</li>
                <li className="sidebar-item">Practice</li>
                <li className="sidebar-item">Leaderboard</li>
                <li className="sidebar-item">Projects</li>
                <li className="sidebar-item">Teams</li>
              </ul>
              <div className="sidebar-level">Level 12</div>
            </div>

            {/* Main panel */}
            <div className="mockup-main">
              <p className="mockup-greeting">Good morning, Arjun 👋</p>
              <p className="mockup-date">Saturday, 2 Apr 2026 — Here's your update</p>

              {/* Stats row */}
              <div className="mockup-stats">
                <div className="stat-tile">
                  <span className="stat-icon">⚡</span>
                  <p className="stat-val">142</p>
                  <p className="stat-label">Problems</p>
                </div>
                <div className="stat-tile">
                  <span className="stat-icon">📌</span>
                  <p className="stat-val">38</p>
                  <p className="stat-label">On Streak</p>
                </div>
                <div className="stat-tile">
                  <span className="stat-icon">🏆</span>
                  <p className="stat-val">#4</p>
                  <p className="stat-label">Leaderboard</p>
                </div>
                <div className="stat-tile">
                  <span className="stat-icon">📁</span>
                  <p className="stat-val">6</p>
                  <p className="stat-label">Projects</p>
                </div>
              </div>

              {/* Cards row */}
              <div className="mockup-cards">
                <div className="info-card info-card--dark">
                  <p className="info-card__title">Practice Arena</p>
                  <p className="info-card__sub">500+ Problems</p>
                </div>
                <div className="info-card info-card--purple">
                  <p className="info-card__title">Team Projects</p>
                  <p className="info-card__sub">Real Workspaces</p>
                </div>
                <div className="info-card info-card--green">
                  <p className="info-card__title">Verified Portfolio</p>
                  <p className="info-card__sub">Auto-Updated</p>
                </div>
              </div>

              {/* Activity bar */}
              <div className="mockup-activity">
                <span className="activity-avatar">A</span>
                <span className="activity-text">@arjun_dev completed PR task — 5 min ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating discovery card (left) */}
      <div className="side-card side-card--left">
        <div className="side-card__img" />
        <p className="side-card__text">Stop solving in isolation. Bridge the gap with real teams.</p>
        <button className="side-card__btn">Explore Projects</button>
      </div>

      {/* Floating refer card (right top) */}
      <div className="refer-card">
        <p className="refer-card__title">Refer a friend<br />and earn XP</p>
        <button className="refer-card__btn">Send Invite</button>
      </div>

      {/* Floating rent/pay card */}
      <div className="pay-card">
        <p className="pay-card__label">Your next milestone</p>
        <p className="pay-card__val">150K+</p>
        <p className="pay-card__sub">Problems Solved</p>
        <button className="pay-card__btn">View Now</button>
      </div>

      {/* QR placeholder */}
      <div className="qr-card">
        <div className="qr-grid">
          {Array.from({ length: 49 }).map((_, i) => (
            <div key={i} className={`qr-cell ${Math.random() > 0.5 ? "filled" : ""}`} />
          ))}
        </div>
      </div>

      {/* Decorative bursts */}
      <div className="burst burst--1">✦</div>
      <div className="burst burst--2">✦</div>

      {/* Bottom stats bar */}
      <div className="hero__stats">
        <div className="hero__stat">
          <span className="hero__stat-val">12,000+</span>
          <span className="hero__stat-label">Registered Developers</span>
        </div>
        <div className="hero__stat-divider" />
        <div className="hero__stat">
          <span className="hero__stat-val">3,400+</span>
          <span className="hero__stat-label">Active Teams</span>
        </div>
        <div className="hero__stat-divider" />
        <div className="hero__stat">
          <span className="hero__stat-val">8,900+</span>
          <span className="hero__stat-label">Projects Shipped</span>
        </div>
        <div className="hero__stat-divider" />
        <div className="hero__stat">
          <span className="hero__stat-val">150K+</span>
          <span className="hero__stat-label">Problems Solved</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;