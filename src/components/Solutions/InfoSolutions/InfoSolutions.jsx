import React from "react";

import "./InfoSolutions.css";

function InfoSolutions(props) {
  return (
    <div className="infoSolutions__box">
      <div className="infoSolutions__box-item">
        <h3 className="infoSolutions__title">Расшифровка тарифов:</h3>
        <p className="infoSolutions__text">
          Лайт - удобный старт для корпоративных сайтов и небольших
          интернет-магазинов
        </p>
        <p className="infoSolutions__text">
          Про - надежный спутник развитых интернет-магазинов, веб-порталов и
          мобильных приложений
        </p>
        <p className="infoSolutions__text">
          Энтерпрайз - инфраструктурное решение для систем по управлению
          бизнесом и размещению продуктов
        </p>
      </div>

      <div className="infoSolutions__box-item">
        <h3 className="infoSolutions__title">Всё включено:</h3>

        <p className="infoSolutions__text">Антивирус</p>

        <p className="infoSolutions__text">Скорость 1 ГБит/сек</p>
        <p className="infoSolutions__text">Защита от DDoS-атак</p>
        <p className="infoSolutions__text">Резервное копирование</p>
      </div>
    </div>
  );
}

export default InfoSolutions;
