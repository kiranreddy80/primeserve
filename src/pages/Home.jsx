// import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CitySelection from "../components/CitySelection";
import Services from "../components/Services";
import Offers from "../components/Offers";
import HomeRepair from "../components/HomeRepair";
import BeautySection from "../components/BeautySection";
import MostBooked from "../components/MostBooked";
import DownloadSection from "../components/DownloadSection";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer"
import PromoBanner from "../components/PromoBanner";
import TermsConditions from "../components/TermsConditions";
import PrivacyPolicy from "../components/PrivacyPolicy";



const Home = () => {
  return (
    <>
      {/* <Navbar /> */}
      <Hero />
      <CitySelection /> 
        <Services /> 
          <PromoBanner /> 
          
        <MostBooked />
    
       <Offers /> 
  <HomeRepair /> 

         <BeautySection />
        <WhyChooseUs />
        <DownloadSection /> 
        <TermsConditions />
        <PrivacyPolicy />
        <Footer/>   
    </>
  );
};

export default Home;
