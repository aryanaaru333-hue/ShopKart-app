import { useState } from "react";
import { FaArrowRight, FaBoxOpen, FaHeadset, FaMessage } from "react-icons/fa6";
import "./Contact.css";

const emptyForm = {
  name: "",
  email: "",
  topic: "",
  message: "",
};

const contactOptions = [
  {
    icon: <FaHeadset aria-hidden="true" />,
    title: "Customer support",
    description: "Tell us what you need help with and our team can point you in the right direction.",
  },
  {
    icon: <FaBoxOpen aria-hidden="true" />,
    title: "Orders and returns",
    description: "For an order question, include your order number in the message.",
  },
  {
    icon: <FaMessage aria-hidden="true" />,
    title: "Send us a message",
    description: "Use the form and we’ll get back to you as soon as we can.",
  },
];

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [submittedName, setSubmittedName] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setSubmittedName("");
    setHasSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedName(form.name.trim());
    setHasSubmitted(true);
    setForm({ ...emptyForm });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="contact-eyebrow">CONTACT SHOPKART</p>
        <h1>We’re here to help.</h1>
        <p>Questions about shopping, an order, or a return? Send us a message.</p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <div className="contact-section-heading">
            <p className="contact-eyebrow">GET IN TOUCH</p>
            <h2>How can we help?</h2>
            <p>
              Choose a topic and share a few details so we can better understand
              what you need.
            </p>
          </div>
          <div className="contact-info-list">
            {contactOptions.map((option) => (
              <a className="contact-info-card" href="#contact-form" key={option.title}>
                <span className="contact-info-icon">{option.icon}</span>
                <div>
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </div>
                <FaArrowRight className="contact-info-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <section className="contact-form-card" aria-labelledby="contact-form-title">
          <div className="contact-form-heading">
            <h2 id="contact-form-title">Send us a message</h2>
            <p>Fields marked with * are required.</p>
          </div>
          {hasSubmitted && (
            <div className="contact-success" role="status" aria-live="polite">
              Thanks{submittedName ? `, ${submittedName}` : ""}! Your message has been submitted.
            </div>
          )}
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your name *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Email address *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="contact-field">
              <label htmlFor="contact-topic">What can we help with? *</label>
              <select
                id="contact-topic"
                name="topic"
                value={form.topic}
                onChange={handleInputChange}
                required
              >
                <option value="" disabled>Select a topic</option>
                <option value="order">Order or delivery</option>
                <option value="return">Returns or refunds</option>
                <option value="product">Product question</option>
                <option value="account">Account help</option>
                <option value="other">Something else</option>
              </select>
            </div>
            <div className="contact-field">
              <label htmlFor="contact-message">Your message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell us a little more..."
                value={form.message}
                onChange={handleInputChange}
                required
              />
            </div>
            <button className="contact-submit-button" type="submit">
              Send message <FaArrowRight aria-hidden="true" />
            </button>
          </form>
        </section>
      </section>
    </main>
  );
};

export default Contact;
