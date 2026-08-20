import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>

      {/* HERO */}

      <section className="home-hero">

        <div className="hero-overlay"></div>

        <div className="container home-hero-content">

          <p className="hero-label">
            WELCOME TO SUNRISE ACADEMY
          </p>

          <h1>
            Where Young Minds
            <br />
            <span>Become Great Leaders.</span>
          </h1>

          <p>
            A nurturing environment where students
            discover their potential, build confidence,
            and prepare for a brighter future.
          </p>

          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">
              Discover Our School
            </Link>

            <Link to="/contact" className="btn btn-light">
              Contact Us
            </Link>
          </div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="section">

        <div className="container intro-grid">

          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
              alt="Students studying"
            />
          </div>

          <div className="intro-content">

            <p className="section-label">
              ABOUT OUR SCHOOL
            </p>

            <h2>
              Education That Goes
              <span> Beyond the Classroom</span>
            </h2>

            <p>
              At Sunrise Academy, we believe education is
              about more than textbooks and examinations.
              We help students develop curiosity, creativity,
              confidence and strong values.
            </p>

            <p>
              Our dedicated teachers and modern learning
              environment encourage every child to discover
              their unique strengths.
            </p>

            <Link to="/about" className="text-link">
              Learn More →
            </Link>

          </div>

        </div>

      </section>


      {/* FEATURES */}

      <section className="features-section">

        <div className="container">

          <div className="section-heading center">

            <p className="section-label">
              WHY CHOOSE US
            </p>

            <h2>
              Building a Strong Foundation
            </h2>

            <p>
              We create an environment where students
              can learn, explore and succeed.
            </p>

          </div>


          <div className="features">

            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>Quality Education</h3>
              <p>
                Experienced teachers and modern
                teaching methods help students achieve
                their academic goals.
              </p>
            </div>


            <div className="feature-card">
              <div className="feature-icon">🌱</div>
              <h3>Holistic Growth</h3>
              <p>
                We focus on academics, sports, creativity,
                leadership and personal development.
              </p>
            </div>


            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Caring Community</h3>
              <p>
                Students learn in a safe, respectful and
                supportive school environment.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* STATS */}

      <section className="stats">

        <div className="container stats-grid">

          <div>
            <strong>25+</strong>
            <span>Years of Excellence</span>
          </div>

          <div>
            <strong>1500+</strong>
            <span>Students</span>
          </div>

          <div>
            <strong>80+</strong>
            <span>Expert Teachers</span>
          </div>

          <div>
            <strong>98%</strong>
            <span>University Success</span>
          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="cta">

        <div className="container">

          <p className="section-label">
            JOIN OUR COMMUNITY
          </p>

          <h2>
            Give Your Child a Brighter Future
          </h2>

          <p>
            Come visit our campus and discover what
            makes Sunrise Academy special.
          </p>

          <Link to="/contact" className="btn btn-primary">
            Get in Touch
          </Link>

        </div>

      </section>

    </main>
  );
}
