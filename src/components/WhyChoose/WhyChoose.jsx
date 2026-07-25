import "./WhyChoose.css";
import {
  FaCheckCircle,
  FaUserMd,
  FaHospital,
  FaSmile,
} from "react-icons/fa";
import Image from "../../assets/images/WhyChoose.png";

const features = [
  {
    id: 1,
    icon: <FaUserMd />,
    title: "Expert Dentists",
    text: "Experienced specialists with years of professional practice.",
  },
  {
    id: 2,
    icon: <FaHospital />,
    title: "Modern Equipment",
    text: "Advanced technology for safe and comfortable treatment.",
  },
  {
    id: 3,
    icon: <FaSmile />,
    title: "Comfortable Care",
    text: "Friendly environment for adults and children.",
  },
  {
    id: 4,
    icon: <FaCheckCircle />,
    title: "Affordable Pricing",
    text: "High quality dental care at reasonable prices.",
  },
];

const WhyChoose = () => {
  return (
    <section className="why">
      <div className="container why-container">

        {/* Left Side */}

        <div className="why-image">

          <div className="image-box">

            <div className="placeholder">
              <img src={Image} alt="WhyChoose" />
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="why-content">

          <span className="section-tag">Why Choose Us</span>

          <h2>
            We Make Your
            <br />
            Dental Experience
            Comfortable
          </h2>

          <p>
            Our experienced team provides advanced dental care with
            modern equipment, ensuring every patient receives the
            highest quality treatment.
          </p>

          <div className="feature-grid">

            {features.map((item) => (

              <div className="feature-card" key={item.id}>

                <div className="feature-icon">
                  {item.icon}
                </div>

                <div>

                  <h4>{item.title}</h4>

                  <p>{item.text}</p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyChoose;