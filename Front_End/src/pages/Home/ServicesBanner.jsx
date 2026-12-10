const services = [
  {
    id: 1,
    icon: "ri-truck-line",
    title: "Fast Shipping",
    text: "Quick and reliable delivery for all your supplements.",
  },
  {
    id: 2,
    icon: "ri-customer-service-2-line",
    title: "24/7 Support",
    text: "We're here to help you with any question, any time.",
  },
  {
    id: 3,
    icon: "ri-secure-payment-line",
    title: "Secure Payment",
    text: "Your payment details are always safe with us.",
  },
];

const ServicesBanner = () => {
  return (
    <section className="section__container banner__container">
      {services.map((service) => (
        <div key={service.id} className="banner__card">
          <span>
            <i className={service.icon}></i>
          </span>
          <h4>{service.title}</h4>
          <p>{service.text}</p>
        </div>
      ))}
    </section>
  );
};

export default ServicesBanner;