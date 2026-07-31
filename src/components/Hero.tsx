import { brand, motionAssets } from '../data/team'
import { MotionVideo } from './MotionVideo'

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="معرفی">
      <MotionVideo
        className="hero__media"
        src={motionAssets.hero}
        poster={motionAssets.heroPoster}
        threshold={0.2}
      />
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__brand">
          <span className="hero__brand-line">Persian</span>
          <span className="hero__brand-line hero__brand-line--accent">Code</span>
        </h1>
        <p className="hero__tagline">{brand.tagline}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#contact">
            شروع همکاری
          </a>
          <a className="btn btn--ghost" href="#work">
            ببین چی ساختیم
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#team" aria-label="برو به تیم">
        <span />
      </a>
    </section>
  )
}
