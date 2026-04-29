import Banner from "../../components/ConstructorPage/Banner/Banner";
import Tariffs from "../../components/ConstructorPage/Tariffs/Tariffs"
import Advantages from "../../components/ConstructorPage/Advantages/Advantages"
import IncludedInTariffs from "../../components/ConstructorPage/IncludedInTariffs/IncludedInTariffs";
import VideoBigContent from "../../assets/video/video-big.mp4"; // 
import Slider from "../../components/ConstructorPage/Slider/Slider";
import Spheres from "../../components/ConstructorPage/Spheres/Spheres"
import HowWorking from "../../components/ConstructorPage/HowWorking/HowWorking"
import VideoPlayer from "../../components/ConstructorPage/VideoPlayer/VideoPlayer"
import FormBid from "../../components/ConstructorPage/FormBid/FormBid"
import FAQ from "../../components/ConstructorPage/FAQ/FAQ"


import "./ConstructorSitePage.css"
export default function ConstructorSitePage (props) {
    return (
        <div className="constructor__container">

                <video className="bigVideo" width="100%" loop autoPlay muted playsInline>
                    <source src={VideoBigContent} type="video/mp4" />
                </video>

        
            <section className="banner">
                <div className="container">
                  <Banner />
                </div>
            </section>

            <section className="tariffs">
                <div className="container">
                    <Tariffs />
                </div>
            </section>

            <section className="advantages">
                <div className="container">
                    <Advantages />
                </div>
            </section>

            <section className="inculededintariffs">
                <div className="container">
                    <IncludedInTariffs />
                </div>
            </section> 

             <section className="slider">
                <div className="container">
                    <Slider />
                </div>
            </section>

             <section className="spheres">
                <div className="container">
                    <Spheres />
                </div>
            </section>

             <section className="how-working">
                <div className="container">
                    <HowWorking />
                </div>
            </section>

             <section className="video-player">
                <div className="container">
                    <VideoPlayer />
                </div>
            </section>


             <section className="form-bid">
                <div className="container">
                    <FormBid />
                </div>
            </section>

             <section className="faq">
                <div className="container">
                    <FAQ />
                </div>
            </section>

        </div>
    );
}

