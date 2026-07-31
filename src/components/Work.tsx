import { motionAssets, projects } from '../data/team'
import { MotionVideo } from './MotionVideo'
import { Reveal } from './Reveal'

export function Work() {
  return (
    <section className="section work" id="work">
      <div className="work__atmosphere" aria-hidden="true">
        <MotionVideo
          src={motionAssets.work}
          poster={motionAssets.workPoster}
          threshold={0.15}
        />
      </div>

      <Reveal className="section__intro">
        <p className="section__eyebrow">Work</p>
        <h2 className="section__title">نمونه‌کارها</h2>
        <p className="section__lead">
          فروشگاه، لندینگ برند، ربات و زیرساخت — هر پروژه یک مسئله مشخص.
        </p>
      </Reveal>

      <ul className="work__list">
        {projects.map((project, index) => (
          <Reveal
            as="li"
            key={project.id}
            className="work__item"
            delayMs={index * 70}
          >
            <div className="work__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="work__body">
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="work__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
            {project.href ? (
              <a className="work__link" href={project.href} target="_blank" rel="noreferrer">
                مشاهده
              </a>
            ) : null}
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
