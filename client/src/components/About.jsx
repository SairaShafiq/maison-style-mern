function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src="/imgs/livingroom2.jpg"
            alt="Elegant interior designed by Maison and Style"
          />
        </div>

        <div className="about-content">
          <p className="section-subtitle">ABOUT OUR STUDIO</p>
          <h2>Designing Spaces That Feel Like Home</h2>
          <p>
            At Maison &amp; Style, we believe every space tells a story. Our
            goal is to create beautiful, comfortable, and functional interiors
            that reflect each client's personality.
          </p>
          <p>
            From modern living rooms to elegant bedrooms, we combine
            creativity, thoughtful details, and style to transform everyday
            spaces.
          </p>
          <a href="#contact" className="about-btn">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;