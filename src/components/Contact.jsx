import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p>
        Have an opportunity or want to work together? Feel free to contact me.
      </p>

      <div className="contact-container">
        <a href="mailto:Hamdaalishmohammed@gmail.com">📧 Email Me</a>

        <a href="https://wa.me/251987150307" target="_blank" rel="noreferrer">
          💬 WhatsApp
        </a>

        <a href="https://github.com/HamdaAlish"
         target="_blank"
         rel="noreferrer">💻 GitHub</a>
      </div>
    </section>
  );
}

export default Contact;
