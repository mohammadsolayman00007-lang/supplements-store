import Banner from "./Banner.jsx";
import Categories from "./Categories.jsx";
import TrendingProducts from "./TrendingProducts.jsx";
import DealsSection from "./DealsSection.jsx";
import OurProducts from "./OurProducts.jsx";
import ServicesBanner from "./ServicesBanner.jsx";
import Blogs from "./Blogs.jsx";
import card1 from "../../assets/card-1.jpg";
import card2 from "../../assets/card-2.jpg";
import card3 from "../../assets/card-3.jpg";

const featured = [
  {
    id: 1,
    image: card1,
    title: "Whey Protein",
    text: "Fast-absorbing protein to support muscle building and post-workout recovery"
  },
  {
    id: 2,
    image: card3,
    title: "Creatine",
    text: "Pure creatine to increase strength and performance in heavy workouts.",
  },
  {
    id: 3,
    image: card2,
    title: "Vitamins",
    text: "Daily vitamins and minerals to support your health and vitality.",
  },
];

const Home = () => {
  return (
    <>
      <Banner />
      <Categories />
      <TrendingProducts />
      <DealsSection/>
      <OurProducts/>
      <ServicesBanner />
      <Blogs/>
    </>
  );
};

export default Home;