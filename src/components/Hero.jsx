import { site, meta, petitionLink } from "../data/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-content reveal">
        <div className="eyebrow">
          {site.party}｜{site.role}
        </div>
        <h1>{site.slogan}</h1>
        <p className="lead">{site.lead}</p>
        <div className="cta-row">
          <a
            className="btn primary"
            href={site.legalConsultUrl}
            target="_blank"
            rel="noreferrer"
          >
            預約法律諮詢
          </a>
          <a
            className="btn btn-feedback"
            href={petitionLink.href}
            {...(petitionLink.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            陳情建言
          </a>
          <a className="btn ghost" href="#policies">
            了解核心政見
          </a>
        </div>
        <div className="hero-tags">
          {site.tags.map((tag) => (
            <span className="hero-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="meta-row">
          {meta.map((item) => (
            <div className="meta-card" key={item.title}>
              <div className="meta-title">{item.title}</div>
              <div className="meta-value">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-visual reveal">
        <div className="orb orb-1" aria-hidden="true"></div>
        <div className="orb orb-2" aria-hidden="true"></div>
        <div className="portrait-card">
          <div className="portrait-badge">{site.role}</div>
          <picture>
            <source srcSet="/linziyu.webp" type="image/webp" />
            <img
              className="portrait"
              src="/linziyu.jpg"
              alt={`${site.name} 官方照片`}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="portrait-caption">
            <div className="portrait-name">{site.name}</div>
            <div className="portrait-party">民眾黨</div>
          </div>
        </div>
      </div>
    </section>
  );
}
