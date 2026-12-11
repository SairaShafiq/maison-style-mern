import { FaHome, FaBuilding, FaUtensils, FaBed } from "react-icons/fa";
function Services() {
  const services = [
    {
       icon: <FaHome />,
      title: "Residential Interior",
      text: "We create warm and elegant homes that reflect your personality and lifestyle.",
    },
    {
       icon: <FaBuilding />,
      title: "Office Design",
      text: "Modern and functional workspaces designed to inspire productivity and creativity.",
    },
    {
       icon: <FaUtensils />,
      title: "Kitchen Design",
      text: "Beautiful and practical kitchens where style meets everyday functionality.",
    },
    {
       icon: <FaBed />,
      title: "Bedroom Design",
      text: "Calm and comfortable bedrooms designed for relaxation and peaceful living.",
    },
  ];

  return (
    <section id="services" className="services">
      <div className="section-heading">
        <p className="section-subtitle">WHAT WE DO</p>
        <h2>Our Design Services</h2>
        <p>
          Thoughtful interiors designed to make every space beautiful,
          functional, and comfortable.
        </p>
      </div>

      <div className="services-container">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;