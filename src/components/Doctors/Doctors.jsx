import "./Doctors.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Doctor1 from "../../assets/Images/Doctor1.png";
import Doctor2 from "../../assets/Images/Doctor2.png";

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    role: "Orthodontist",
    image: Doctor2,
  },
  {
    id: 2,
    name: "Dr. Michael Brown",
    role: "Dental Surgeon",
    image: Doctor1,
  },
  {
    id: 3,
    name: "Dr. Emily Davis",
    role: "Cosmetic Dentist",
    image: Doctor2,
  },
];

const Doctors = () => {
  return (
    <section className="doctors">
      <div className="container">
        <div className="doctors-title">
          <span className="section-title">Our Team</span>
        </div>

        <h2>Meet Our Expert Dentists</h2>

        <p className="doctor-text">
          Our professional team is dedicated to providing exceptional dental
          care using modern technology.
        </p>

        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <div className="doctor-card" key={doctor.id}>
              <div className="doctor-image">
                <img src={doctor.image} alt={doctor.image} />
              </div>

              <div className="doctor-info">
                <h3>{doctor.name}</h3>

                <span>{doctor.role}</span>

                <div className="doctor-social">
                  <FaFacebookF />

                  <FaInstagram />

                  <FaLinkedinIn />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
