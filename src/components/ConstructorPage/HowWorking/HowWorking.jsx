import { object } from "yup";
import "./HowWorking.css";

import React from "react";

  ; 



  const cardValue = [
  {
    id:"01",
    title: "Регистрация",
  },

  {
    id:"02",
    title: "Выбор шаблона",
  },

  {
    id:"03",
    title: "Настройка",
  },

  {
    id:"04",
    title: "Заполнение контентом",
  },

  {
    id:"05",
    title: "Оплата тарифа",
  },

  {
    id:"06",
    title: "Публикация",
  },

];


export default function HowWorking (props) {


    return (
      <div className="how-working__box">

        <div className="how-working__header">
          <h2 className="how-working__header-text">
            Порядок работы
          </h2>

        </div>

        <div className="how-working__card-list">

            {
              cardValue.map((object) => 
                <div className= "card-how-working" key={object.id}>
                
                <div className="card-how-working__badge">
                  <span className="card-how-working__badge-text">{object.id}</span>
                </div>

                <div className="card-how-working__text">
                    <span className="card-how-working__text-title">{object.title}</span>
                </div>

            </div>
              
              )
            }
        </div>

      </div>
    );
}

