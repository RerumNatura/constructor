import Banner from "../../components/ConstructorPage/Banner/Banner";
import Tariffs from "../../components/ConstructorPage/Tariffs/Tariffs"
import Advantages from "../../components/ConstructorPage/Advantages/Advantages"

import VideoBigContent from "../../assets/video/video-big.mp4"; // вынесеноd

import "./ConstructorSitePage.css"
function ConstructorSitePage (props) {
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
        </div>
    );
}


export default ConstructorSitePage;