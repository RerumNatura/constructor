import { useGetTarrifsQuery } from "../../../../redux/api";

import BreadCrumbs from "../../../../components/BreadCrumbs/BreadCrumbs";
import BannerVideo from "../../../../components/Integration/BannerVideo/bannerVideo";
import FormWithImage from "../../../../components/FormComponent/FormWithImage";

import Tarrifs24 from "../../../../components/IntegrationBitrix24Page/Tarrifs24/Tarrifs24";
import Partner24 from "../../../../components/IntegrationBitrix24Page/Partner24/Partner24";

import "./IntegrationBitrix24Page.css";

function IntegrationBitrix24Page(props) {
  const {
    data: tarrifs,
    error: errorTarrifs,
    isLoading: isLoadingTarrifs,
  } = useGetTarrifsQuery();

  if (errorTarrifs) {
    return <h1>An error occurred. Please try again.</h1>;
  }

  if (isLoadingTarrifs) {
    return <h1>'...Loading'</h1>;
  }

  return (
    <>
      {" "}
      <title></title>
      <meta name="description" content="" />
      <meta name="keywords" content="" />
      <BreadCrumbs text={"Bitrix24"} />
      <div className="developmentPage__container">
        <section className="developmentPage__box">
          <div className="container">
            <BannerVideo
              header={"Bitrix24"}
              classHeaderBanner={"integrationBitrix24Page__header-banner"}
            />
          </div>
        </section>

        <section className="developmentPage__box">
          <div className="container">
            <Tarrifs24 tarrifs={tarrifs.tarrifs} />
          </div>
          <div className={"container"}>
            <p className={"developmentPage__txt"}>
              Стоимость указана за 1 месяц при условии оплаты тарифа на 12
              месяцев
            </p>
          </div>
        </section>

        <section className="developmentPage__box">
          <div className="container">
            <Partner24 />
          </div>
        </section>

        <section className="developmentPage__box">
          <FormWithImage />
        </section>
      </div>
    </>
  );
}

export default IntegrationBitrix24Page;
