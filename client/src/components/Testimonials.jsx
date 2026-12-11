import { FaStar, FaQuoteLeft } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      name: "Ayesha Khan",
      role: "Homeowner",
      text: "They turned our empty living room into a warm and elegant space. Every detail felt carefully thought through.",
    },
    {
      name: "Bilal Ahmed",
      role: "Startup Founder",
      text: "Our new office is bright, modern and comfortable. The team loves coming to work now.",
    },
    {
      name: "Sana Malik",
      role: "Homeowner",
      text: "From the first meeting to the final touches, the whole process was smooth and professional.",
    },
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="section-heading">
        <p className="section-subtitle">TESTIMONIALS</p>
        <h2>What Our Clients Say</h2>
        <p>
          Real words from people who trusted us with their spaces.
        </p>
      </div>

      <div className="testimonials-container">
        {reviews.map((review) => (
          <div className="testimonial-card" key={review.name}>
            <FaQuoteLeft className="quote-icon" />
            <p className="testimonial-text">{review.text}</p>
            <div className="stars">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <h3>{review.name}</h3>
            <span>{review.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;