import React from "react";

import FormComponentAiConf from "../../components/FormComponent/FormComponentAiConf";
import "./AiConfPage.css";

function AiConfPage(props) {
  return (
    <div className="writeToTheDirector__container">
      <div className="container">
        <div className="writeToTheDirector__form">
          <FormComponentAiConf header="Получите подборку ИИ-сервисов и месяц хостинга бесплатно!" />
        </div>
      </div>
    </div>
  );
}

export default AiConfPage;
