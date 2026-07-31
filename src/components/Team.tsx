import { members } from '../data/team'
import { MotionVideo } from './MotionVideo'
import { Reveal } from './Reveal'

export function Team() {
  return (
    <section className="section team" id="team">
      <Reveal className="section__intro">
        <p className="section__eyebrow">Team</p>
        <h2 className="section__title">کسانی که می‌سازند</h2>
        <p className="section__lead">
          یک تیم جمع‌وجور برای تحویل واقعی — نه اسلاید، نه وعدهٔ خالی.
        </p>
      </Reveal>

      <ul className="team__grid">
        {members.map((member, index) => (
          <Reveal
            as="li"
            key={member.id}
            className="team__card"
            delayMs={index * 90}
          >
            <div className="team__media">
              <MotionVideo
                src={member.motion}
                poster={member.avatar}
                threshold={0.4}
              />
            </div>
            <div className="team__meta">
              <div className="team__names">
                <h3>{member.name}</h3>
                <span lang="en">{member.nameEn}</span>
              </div>
              <p className="team__role">{member.role}</p>
              <p className="team__bio">{member.bio}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
