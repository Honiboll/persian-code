import { brand, contacts } from '../data/team'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <Reveal className="contact__panel">
        <p className="section__eyebrow">Contact</p>
        <h2 className="section__title">پروژه بعدی‌تان را بسازیم</h2>
        <p className="section__lead">
          برای استعلام، همکاری یا لینک «ساخته‌شده توسط» در فوتر سایت‌تان بنویسید.
        </p>

        <ul className="contact__links">
          {contacts.map((item) => (
            <li key={item.id}>
              <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="contact__label">{item.label}</span>
                {item.hint ? <span className="contact__hint">{item.hint}</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <footer className="site-footer">
        <p>
          <span className="site-footer__brand">{brand.name}</span>
          <span aria-hidden="true"> · </span>
          ساخته‌شده برای معرفی تیم در پروژه‌های واقعی
        </p>
      </footer>
    </section>
  )
}
