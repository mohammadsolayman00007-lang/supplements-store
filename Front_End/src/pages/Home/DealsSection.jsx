import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import dealImage from "../../assets/card.jpg";

const targetDate = new Date("2026-12-31T23:59:59");

const getTimeLeft = () => {
  const diff = targetDate - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const DealsSection = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section__container deals__container">
      <div className="deals__image">
        <img src={dealImage} alt="Special deal" />
      </div>
      <div className="deals__content">
        <h5>GET UP TO 20% DISCOUNT</h5>
        <h4>Deal of the Month</h4>
        <p>
          Grab your favorite creatine, protein and pre-workout at a special
          price before the offer ends.
        </p>
        <div className="deals__countdown">
          <div className="deals__countdown__card">
            <h4>{timeLeft.days}</h4>
            <p>Days</p>
          </div>
          <div className="deals__countdown__card">
            <h4>{timeLeft.hours}</h4>
            <p>Hours</p>
          </div>
          <div className="deals__countdown__card">
            <h4>{timeLeft.minutes}</h4>
            <p>Mins</p>
          </div>
          <div className="deals__countdown__card">
            <h4>{timeLeft.seconds}</h4>
            <p>Secs</p>
          </div>
        </div>
        <button className="btn" style={{ marginTop: "2rem" }}>
          <Link to="/shop">SHOP NOW</Link>
        </button>
      </div>
    </section>
  );
};

export default DealsSection;