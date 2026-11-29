
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Users,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Network,
  Target,
  Sparkles,
  CheckCircle2
} from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Placement Intelligence Hub",
    description:
      "Stay updated with placement opportunities, company requirements, eligibility criteria and interview experiences.",
    color: "purple",
    number: "01"
  },
  {
    icon: Users,
    title: "Smart Team Finder",
    description:
      "Find teammates with complementary skills and build teams for hackathons, projects and competitions.",
    color: "blue",
    number: "02"
  },
  {
    icon: BookOpen,
    title: "Peer Learning Circles",
    description:
      "Connect with fellow learners, set goals, share resources and grow together.",
    color: "orange",
    number: "03"
  },
  {
    icon: CalendarDays,
    title: "Events and Campus Updates",
    description:
      "Discover upcoming college events, workshops, hackathons and important announcements.",
    color: "green",
    number: "04"
  }
];

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-tag">
            <Sparkles size={15} />
            YOUR CAMPUS, ONE CONNECTED PLACE
          </div>

          <h1>
            Your Campus Life,
            <br />
            <span>Connected.</span>
          </h1>

          <p>
            One platform to explore placements, find project teammates,
            learn with peers and stay connected with everything happening
            on your campus.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-large">
              Get Started <ArrowRight size={18} />
            </Link>
            <a href="#features" className="btn btn-outline btn-large">
              Explore Features
            </a>
          </div>

          <div className="hero-points">
            <span><CheckCircle2 size={16} /> Student focused</span>
            <span><CheckCircle2 size={16} /> One campus ecosystem</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-illustration-card">
            <div className="illustration-top">
              <div className="illustration-logo">
                <GraduationCap size={27} />
              </div>
              <div>
                <strong>Campus Connect</strong>
                <span>Your student community</span>
              </div>
            </div>

            <div className="illustration-heading">
              <span>YOUR CAMPUS AT A GLANCE</span>
              <h3>Everything you need, in one place.</h3>
            </div>

            <div className="illustration-grid">
              <div className="illustration-tile tile-purple">
                <BriefcaseBusiness size={24} />
                <strong>Placements</strong>
                <span>Career opportunities</span>
              </div>
              <div className="illustration-tile tile-blue">
                <Users size={24} />
                <strong>Team Finder</strong>
                <span>Build together</span>
              </div>
              <div className="illustration-tile tile-orange">
                <BookOpen size={24} />
                <strong>Learning</strong>
                <span>Grow together</span>
              </div>
              <div className="illustration-tile tile-green">
                <CalendarDays size={24} />
                <strong>Campus Events</strong>
                <span>Stay involved</span>
              </div>
            </div>

            <div className="illustration-footer">
              <Network size={17} />
              A more connected campus starts here.
            </div>
          </div>

          <div className="floating-note floating-note-one">
            <Target size={19} />
            <span><strong>Find your path</strong>Explore opportunities</span>
          </div>

          <div className="floating-note floating-note-two">
            <Users size={19} />
            <span><strong>Build connections</strong>Learn and collaborate</span>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="section-eyebrow">WHAT WE OFFER</span>
          <h2>Everything your campus community needs</h2>
          <p>
            Four essential spaces designed to make student life more
            connected, collaborative and productive.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <div className={`feature-icon ${feature.color}`}>
                    <Icon size={25} />
                  </div>
                  <span>{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
               <p>{feature.description}</p>

<Link
  to={
    feature.title === "Events and Campus Updates"
      ? "/events"
      : "/register"
  }
  className="feature-link"
>
  Explore feature <ArrowRight size={16} />
</Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-visual">
          <div className="about-icon">
            <GraduationCap size={66} />
          </div>
          <div className="about-mini-card">
            <Users size={20} />
            <span>Students • Seniors • Alumni</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">ABOUT CAMPUS CONNECT</span>
          <h2>More than a platform. A connected campus community.</h2>
          <p>
            Campus Connect brings students, seniors, alumni and college
            administration together through a shared digital ecosystem.
            It makes important campus information easier to discover and
            meaningful collaboration easier to build.
          </p>
          <Link to="/register" className="btn btn-primary">
            Join the community <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="cta-section">
        <div>
          <span>BE PART OF YOUR CAMPUS COMMUNITY</span>
          <h2>Make your campus experience count.</h2>
          <p>Discover opportunities. Build connections. Grow together.</p>
        </div>
        <Link to="/register" className="btn btn-light">
          Get Started <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}

export default Home;
