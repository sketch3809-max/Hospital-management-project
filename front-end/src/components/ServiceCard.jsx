import { Link } from "react-router-dom";

function ServiceCard() {

    return(

        <section id="services" className="services">

            <h2>Our Services</h2>

            <div className="cards">

                <Link to="/doctor" className="card">

                    👨‍⚕️

                    <h3>Expert Doctors</h3>

                </Link>

                <Link to="/laboratory" className="card">

                    🧪

                    <h3>Laboratory</h3>

                </Link>

                <Link to="/pharmacy" className="card">

                    💊

                    <h3>Pharmacy</h3>

                </Link>

                <Link to="/ai-assistant" className="card">

                    🤖

                    <h3>AI Assistant</h3>

                </Link>

            </div>

        </section>

    )

}

export default ServiceCard;