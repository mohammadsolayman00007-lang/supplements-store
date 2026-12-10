import { useState } from "react";

const info = [
  { id: 1, icon: "ri-map-pin-2-fill", title: "Address", text: "Your City, Your Country" },
  { id: 2, icon: "ri-mail-fill", title: "Email", text: "support@yourstore.com" },
  { id: 3, icon: "ri-phone-fill", title: "Phone", text: "+000 000 0000" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <section className="section__container">
        <h2 className="section__header">Contact Us</h2>
        <p className="section__subheader">
          Have a question about a product? Send us a message and we will get
          back to you.
        </p>
      </section>

      <section className="section__container banner__container">
        {info.map((item) => (
          <div key={item.id} className="banner__card">
            <span>
              <i className={item.icon}></i>
            </span>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </section>

      <section className="section__container">
        <form className="contact__form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your message"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit" className="btn">
            Send Message
          </button>
          {sent && (
            <p className="contact__success">
              Thank you! Your message has been sent.
            </p>
          )}
        </form>
      </section>
    </>
  );
};

export default Contact;