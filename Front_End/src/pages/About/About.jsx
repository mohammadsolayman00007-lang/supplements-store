const values = [
  {
    id: 1,
    icon: "ri-medal-line",
    title: "Premium Quality",
    text: "We only sell supplements from trusted, well-known brands.",
  },
  {
    id: 2,
    icon: "ri-shield-check-line",
    title: "100% Authentic",
    text: "Every product is original, sealed and checked before shipping.",
  },
  {
    id: 3,
    icon: "ri-customer-service-2-line",
    title: "Real Support",
    text: "Our team helps you choose what fits your training goals.",
  },
];

const About = () => {
  return (
    <>
      <section className="section__container about__container">
        <h2 className="section__header">About Us</h2>
        <p className="section__subheader">
          We started this store for athletes who want honest, high-quality
          supplements without the guesswork. From creatine and protein to
          daily vitamins, everything we sell is chosen to support your
          training and recovery.
        </p>
      </section>

      <section className="section__container banner__container">
        {values.map((value) => (
          <div key={value.id} className="banner__card">
            <span>
              <i className={value.icon}></i>
            </span>
            <h4>{value.title}</h4>
            <p>{value.text}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default About;