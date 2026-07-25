import "./Counter.css";
import { FaSmile, FaUserMd, FaAward, FaHospital } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

const AnimatedNumber = ({ target, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      setCount(Math.floor(percentage * target));

      if (percentage < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [hasAnimated, target, duration]);

  return (
    <h2 ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </h2>
  );
};

const Counter = () => {
  return (
    <section className="counter">
      <div className="container counter-grid">
        <div className="counter-card">
          <FaSmile />
          <AnimatedNumber target={5000} suffix="+" />
          <p>Happy Patients</p>
        </div>

        <div className="counter-card">
          <FaUserMd />

          <AnimatedNumber target={25} suffix="+" />

          <p>Expert Doctors</p>
        </div>

        <div className="counter-card">
          <FaAward />

          <AnimatedNumber target={15} suffix="+" />

          <p>Years Experience</p>
        </div>

        <div className="counter-card">
          <FaHospital />

          <AnimatedNumber target={10} suffix="+" />

          <p>Dental Services</p>
        </div>
      </div>
    </section>
  );
};

export default Counter;
