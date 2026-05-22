import HomeBenefits from "../components/HomeBenefits";
import HomeCategories from "../components/HomeCategories";
import HomeHero from "../components/HomeHero";
import HomeNewsletter from "../components/HomeNewsletter";
import HomePopularProducts from "../components/HomePopularProducts";
import HomePromoBanner from "../components/HomePromoBanner";

const Home = () => {
  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <HomeHero />
      <HomeBenefits />
      <HomeCategories />
      <HomePopularProducts />
      <HomePromoBanner />
      <HomeNewsletter />
    </div>
  );
};

export default Home;
