import { Leaf, Cake, Heart, MapPin, Phone, Mail, Clock, AtSign } from 'lucide-react'

const contact = {
  address: 'Al-Rimal, Gaza',
  phone: '+972 56 505 0848',
  email: 'sprinklyshop@gmail.com',
  hours: 'Daily 8 AM – 11 PM',
  instagram: '@sprinklyshop',
}

const values = [
  {
    id: 1,
    icon: Leaf,
    color: 'green',
    title: 'Organic ingredients',
    desc: 'We use organic flour, free-range eggs, real butter and fresh fruit. No shortcuts.',
  },
  {
    id: 2,
    icon: Cake,
    color: 'pink',
    title: 'Baked fresh every day',
    desc: 'Every cake, donut and macaron is made in our kitchen each morning, never the day before.',
  },
  {
    id: 3,
    icon: Heart,
    color: 'peach',
    title: 'Made with love',
    desc: 'A small team, a warm table and a sweet treat. We bake for birthdays and for ordinary days.',
  },
]

function About() {
  return (
    <>
      <section className="menu-hero">
        <h1>about us</h1>
        <p>
          Sprinkly Shop is a small café for cakes, donuts and cold drinks. We keep
          it simple: good ingredients, fresh baking and a table waiting for you.
        </p>
      </section>

      <section className="about-section">
        <p className="section-label">What we believe</p>
        <h2>Simple food, made well</h2>

        <div className="about-grid">
          {values.map((v) => {
            const Icon = v.icon
            return (
              <article key={v.id} className={`about-card ${v.color}`}>
                <div className="feature-icon"><Icon size={26} /></div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="about-section">
        <p className="section-label">Get in touch</p>
        <h2>Come say hello</h2>

        <div className="contact-card">
          <div className="contact-row">
            <span className="contact-icon"><MapPin size={20} /></span>
            <span>{contact.address}</span>
          </div>
          <div className="contact-row">
            <span className="contact-icon"><Phone size={20} /></span>
            <span>{contact.phone}</span>
          </div>
          <div className="contact-row">
            <span className="contact-icon"><Mail size={20} /></span>
            <span>{contact.email}</span>
          </div>
          <div className="contact-row">
            <span className="contact-icon"><Clock size={20} /></span>
            <span>{contact.hours}</span>
          </div>
          <div className="contact-row">
            <span className="contact-icon"><AtSign size={20} /></span>
            <span>{contact.instagram}</span>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
