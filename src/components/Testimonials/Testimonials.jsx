import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Sarah Williams",
    role: "Patient",
    review:
      "The doctors were incredibly professional and made me feel comfortable throughout the treatment. Highly recommended!",
  },
  {
    id: 2,
    name: "John Smith",
    role: "Patient",
    review:
      "Amazing experience! The clinic is modern, clean, and the staff is very friendly.",
  },
  {
    id: 3,
    name: "Emily Johnson",
    role: "Patient",
    review:
      "Excellent service with affordable prices. I finally have the smile I always wanted.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">

      <div className="container">
        <div className="testimonial-title">
        <span className="section-tag">
          Testimonials
        </span>
        </div>

        <h2>
          What Our Patients Say
        </h2>

        <p className="testimonial-text">
          We are proud to have earned the trust of thousands of happy patients.
        </p>

        <div className="testimonial-grid">

          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.id}>

              <div className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="review">
                "{item.review}"
              </p>

              <div className="patient">

                <div className="avatar">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Testimonials;