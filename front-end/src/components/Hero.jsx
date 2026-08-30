import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (

    <section className="hero">

      <div className="hero-content">

        <h1>
          Hospital Management System
        </h1>

        <p>
          Smart Healthcare Powered by Artificial Intelligence
        </p>

        <button onClick={() => navigate("/appointment")}>
          Book Appointment
        </button>

      </div>

    </section>

  );

}

export default Hero;