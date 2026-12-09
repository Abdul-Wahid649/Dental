
import "./About.css";

function About() {
  return (
    <main>
      {/* About Hero Section */}
      <section className="about-hero py-5">
        <div className="container py-lg-5">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <span className="badge rounded-pill bg-info-subtle text-info mb-3">
                About SmileCare
              </span>

              <h1 className="fw-bold display-4">
                Your Smile, Our Priority
              </h1>

              <p className="text-secondary mt-3">
                Discover our commitment to quality dental care
                and creating healthy, beautiful smiles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section className="about-content py-5">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">

            {/* Image */}
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900"
                alt="Modern dental clinic"
                className="img-fluid rounded-4 shadow"
              />
            </div>

            {/* Content */}
            <div className="col-lg-6">
              <span className="text-info fw-semibold">
                WHO WE ARE
              </span>

              <h2 className="fw-bold mt-2">
                Caring For Your Smile With Excellence
              </h2>

              <p className="text-secondary mt-3">
                At SmileCare Dental Clinic, we believe everyone
                deserves a healthy and confident smile. Our team
                is dedicated to providing quality dental care
                in a friendly and comfortable environment.
              </p>

              <p className="text-secondary">
                We combine modern dental technology with
                personalized attention to make every visit
                a positive experience.
              </p>

              <button className="btn btn-info text-white rounded-pill px-4 py-2 mt-2">
                Learn More
              </button>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
