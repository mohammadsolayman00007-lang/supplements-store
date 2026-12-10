import blogs from "../../data/blogs.json";

const Blogs = () => {
  return (
    <section className="section__container blog__container">
      <h2 className="section__header">Latest From Blog</h2>
      <p className="section__subheader">
        Tips and guides on supplements, training and nutrition.
      </p>
      <div className="blog__grid">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog__card">
            <img src={blog.imageUrl} alt={blog.title} />
            <div className="blog__card__content">
              <h6>{blog.subtitle}</h6>
              <h4>{blog.title}</h4>
              <p>{blog.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blogs;