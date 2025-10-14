import React from "react";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Welcome to our learning hive!</h1>
            <p className="sub">
              <strong>Student-loved, parent-approved</strong><br />
              Welcome to Dagupan City's premier destination for one-on-one academic
              tutorial and toddlers playgroup! We are not just a learning hive, we are a family!
            </p>
            <button className="btn-primary">Get Started Today</button>
          </div>

          <div className="hero-honeycomb">
            {/* decorative hexes */}
            <div className="hex hex--lg" />
            <div className="hex hex--sm" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container section">
        <h2 className="section-title">Our Services Offered</h2>
        <div className="grid-3">
          {[
            "TODDLERS PLAYGROUP",
            "ACADEMIC TUTORIAL",
            "Kinder Quest",
            "EXAMINATION PREPARATION",
            "SPED TUTORIAL",
            "Reading and Writing Program",
          ].map((t, i) => (
            <div className="service-card" key={i}>
              <div className="service-img" />
              <div className="service-body">
                <h4>{t}</h4>
                <ul className="bullets">
                  <li>Engaging activities, caring mentors</li>
                  <li>Personalized guidance</li>
                  <li>Safe, friendly environment</li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="container section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="grid-2">
          <Feature
            icon="👩‍🏫"
            title="Excellent Teachers"
            text="Our team is passionate, dedicated, and trained to bring out the best in every child."
          />
          <Feature
            icon="🧾"
            title="Personalized Worksheets & Activities"
            text="Each activity is thoughtfully crafted to fit your child's pace and learning style."
          />
          <Feature
            icon="🏫"
            title="Child-Friendly Environment"
            text="A safe, cozy, welcoming space that makes learning enjoyable."
          />
          <Feature
            icon="📅"
            title="Flexible Schedules"
            text="We value your time; learning fits seamlessly into your family's routine."
          />
        </div>
        <p className="why-foot">
          With the right support, children grow more confident and ready to face challenges.
        </p>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="container section">
        <h2 className="section-title">Parent Testimonies</h2>
        <div className="grid-3">
          {[
            "It's been amazing to witness how they nurture early literacy...",
            "Thank you so much BeeBright... My son has shown great improvements since day one...",
            "A big thank you to BeeBright and the amazing teachers. In just a month...",
          ].map((q, i) => (
            <div className="testimonial-card" key={i}>
              <p className="quote">“{q}”</p>
              <div className="testi-foot">
                <span className="avatar">👤</span>
                <Stars />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container section">
        <h2 className="section-title">Ready to Get Started?</h2>
        <div className="contact-grid">
          <ContactItem icon="📞" label="(075) 636 8093" />
          <ContactItem icon="✉️" label="beebrightph@gmail.com" />
          <ContactItem icon="📍" label="Room A, 2nd Flr., Teo-Tray Bldg., Tapuac, Dagupan City" />
          <ContactItem icon="📸" label="beebrighttch_" />
        </div>
      </section>
    </main>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <div>
        <h4 className="feature-title">{title}</h4>
        <p className="feature-text">{text}</p>
      </div>
    </div>
  );
}

function Stars() {
  return <div className="stars">★ ★ ★ ★ ★</div>;
}

function ContactItem({ icon, label }) {
  return (
    <div className="contact-item">
      <div className="contact-icon">{icon}</div>
      <div className="contact-label">{label}</div>
    </div>
  );
}
