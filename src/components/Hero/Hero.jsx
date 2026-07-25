import "./Hero.css";
// import heroDoctor from "../../assets/images/hero-doctor.png";
import { FaArrowRight} from "react-icons/fa";
import { HiUsers } from "react-icons/hi2";
import heroDoctor from "../../assets/images/Dentist.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-wrapper">
        <div className="hero-left">
          <span className="hero-badge">Welcome To SmileCare</span>

          <h1>
            Your <span>Smile</span>
            <br />
            Is Our Priority
          </h1>

          <p>
            We provide professional dental care using the latest technology to
            keep your smile healthy, beautiful, and confident.
          </p>

          <div className="hero-btns">
            <button className="primary-btn">Book Appointment</button>

            <button className="secondary-btn">
              Explore Services
              <FaArrowRight />
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-placeholder">
            <img src={heroDoctor} alt="Dentist" className="hero-image" />
          </div>

          <div className="dot-pattern"></div>

          <div className="rating card">
            ⭐
            <div>
              <h4>4.9 Rating</h4>
              <p>1200+ Reviews</p>
            </div>
          </div>

          <div className="patients card">
            👥
            <div>
              <h4>5000+</h4>
              <p>Happy Patients</p>
            </div>
          </div>

          <div className="emergency card">
            ❤️
            <div>
              <h4>24/7</h4>
              <p>Emergency Care</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
