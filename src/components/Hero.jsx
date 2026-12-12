import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hello, I'm Hamda</h1>
        <h2>Software Engineering Student</h2>
        <p>
          I am passionate about web development and building useful digital
          experiences.
        </p>
      </div>

      <div className="hero-image">
        <img src="/src/assets/hamda.jpg" alt="Hamda" />
      </div>
    </section>
  );
}

export default Hero;
