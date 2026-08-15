import {
  certifications,
  experience,
  projects,
  skills,
  type SectionSlug,
} from "../data/sections";

export default function SectionContent({ slug }: { slug: SectionSlug }) {
  switch (slug) {
    case "me":
      return (
        <>
          <p className="section-body">
            Hi! I&apos;m <strong>Om Nayak</strong>, a Computer Science and
            Engineering student at VIT with a strong interest in software
            development, AI/ML, backend systems, and cloud technologies. I enjoy
            building scalable applications and solving complex engineering
            problems through practical, reliable solutions.
          </p>
          <p className="section-body">
            Currently working on AI engineering, full-stack development, backend
            systems, and cloud-native technologies, with hands-on experience in
            Python, Java, React, Node.js, AWS, Docker, and machine learning.
          </p>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">🎓 Education</span>
              <span>B.Tech Computer Science</span>
            </div>
            <div className="info-item">
              <span className="info-label">💼 Status</span>
              <span>Open to opportunities</span>
            </div>
            <div className="info-item">
              <span className="info-label">🌐 Languages</span>
              <span>English, Hindi, Marathi</span>
            </div>
            <div className="info-item">
              <span className="info-label">⚡ Interests</span>
              <span>AI, Open Source, Design</span>
            </div>
          </div>
        </>
      );

    case "experience":
      return (
        <div className="experience-list">
          {experience.map((item) => (
            <div key={`${item.company}-${item.role}`} className="experience-item">
              <div className="experience-header">
                <div>
                  <div className="experience-role">{item.role}</div>
                  <div className="experience-company">{item.company}</div>
                </div>
                <div className="experience-meta">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
              </div>
              <ul className="experience-bullets">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "projects":
      return (
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.name} className="project-item">
              <div className="project-emoji">{p.emoji}</div>
              <div className="project-info">
                <div className="project-name">
                  {p.name}
                  {p.link ? (
                    <a
                      href={p.link}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${p.name}`}
                    >
                      ↗
                    </a>
                  ) : null}
                </div>
                <div className="project-desc">{p.desc}</div>
                <div className="project-metrics">
                  {p.metrics.map((metric) => (
                    <span key={metric} className="project-metric">
                      {metric}
                    </span>
                  ))}
                </div>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      );

    case "skills":
      return (
        <div className="skills-list">
          {skills.map((s) => (
            <div key={s.name} className="skill-row">
              <div className="skill-meta">
                <span>
                  {s.icon} {s.name}
                </span>
                <span className="skill-pct">{s.level}%</span>
              </div>
              <div className="skill-track">
                <div
                  className="skill-fill"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      );

    case "contact":
      return (
        <>
          <p className="section-body">
            I&apos;m always happy to connect — whether it&apos;s a project,
            collaboration, or just a chat!
          </p>
          <div className="contact-list">
            <a href="mailto:om.nayak0605@gmail.com" className="contact-row">
              ✉️ <span>om.nayak0605@gmail.com</span>
            </a>
            <a
              href="https://github.com/MinionHub06"
              className="contact-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              🐙 <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/om-nayak-b3587228a"
              className="contact-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              💼 <span>LinkedIn</span>
            </a>
            <a href="tel:+917441112715" className="contact-row">
              📱 <span>+91 7441112715</span>
            </a>
          </div>
        </>
      );

    case "certifications":
      return (
        <div className="certifications-list">
          {certifications.map((c) => (
            <div key={c.name} className="certification-item">
              <div className="certification-icon">{c.icon}</div>
              <div className="certification-info">
                <div className="certification-name">
                  {c.name}
                  {c.link ? (
                    <a
                      href={c.link}
                      className="certification-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${c.name} credential`}
                    >
                      ↗
                    </a>
                  ) : null}
                </div>
                <div className="certification-provider">{c.provider}</div>
              </div>
            </div>
          ))}
        </div>
      );

    case "resume":
      return (
        <>
          <p className="section-body">
            Preview or download my latest resume below.
          </p>
          <iframe
            src="/ResumeNew.pdf"
            className="resume-preview"
            title="Om Nayak resume preview"
          />
          <a href="/ResumeNew.pdf" download className="download-btn">
            ⬇ Download Resume (PDF)
          </a>
        </>
      );

    default:
      return null;
  }
}
