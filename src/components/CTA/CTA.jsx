import "./CTA.css";
import { FaCalendarCheck } from "react-icons/fa";

const CTA = () => {
  return (
    <section className="cta">

      <div className="container">

        <div className="cta-box">

          <div className="cta-content">

            <span>Book Your Appointment</span>

            <h2>
              Ready To Transform
              <br />
              Your Smile?
            </h2>

            <p>
              Schedule your visit today and let our experienced dentists
              help you achieve a healthy and beautiful smile.
            </p>

          </div>

          <div className="cta-btn">

            <button>

              <FaCalendarCheck />

              Book Appointment

            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTA;