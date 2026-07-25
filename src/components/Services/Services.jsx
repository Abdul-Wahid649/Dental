import "./Services.css";
import {
  FaTooth,
  FaTeeth,
  FaSmile,
  FaSyringe,
  FaNotesMedical,
  FaHeartbeat,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaTooth />,
    title: "Teeth Cleaning",
    text: "Professional cleaning for a brighter and healthier smile.",
  },
  {
    id: 2,
    icon: <FaSmile />,
    title: "Teeth Whitening",
    text: "Get a sparkling white smile with advanced whitening.",
  },
  {
    id: 3,
    icon: <FaTeeth />,
    title: "Dental Implants",
    text: "Permanent replacement for missing teeth.",
  },
  {
    id: 4,
    icon: <FaSyringe />,
    title: "Root Canal",
    text: "Pain-free root canal treatment using modern technology.",
  },
  {
    id: 5,
    icon: <FaHeartbeat />,
    title: "Emergency Care",
    text: "24/7 emergency dental services for urgent cases.",
  },
  {
    id: 6,
    icon: <FaNotesMedical />,
    title: "Braces",
    text: "Straighten your teeth with comfortable braces.",
  },
];

const Services = () => {
  return (
    <section className="services">
      <div className="container container-services">
        <div className="service-title">
        <span className="section-tag">
          Our Services
        </span>
        </div>

        <h2>
          Complete Dental Care
          <br />
          For Every Smile
        </h2>

        <p className="section-text">
          We provide advanced dental treatments with modern equipment and
          experienced specialists.
        </p>

        <div className="service-grid">

          {services.map((service) => (
            <div className="service-card" key={service.id}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.text}</p>

              <button>
                Learn More →
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;