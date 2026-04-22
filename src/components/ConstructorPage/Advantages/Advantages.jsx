import { object } from "yup";
import "./Advantages.css";

import Rocket from "./Rocket.svg"
import React from "react";
import { Link } from "react-router-dom";
import MoreIcon from '../../../assets/icons/more.svg' // будет заполнено иконкой
  ; // будет заполнено иконкой



  const cardValue = [
  {
    id:1,
    // svg: Rocket,                // будет заполнено иконкой
    textBadge: "Дизайн",          // будет заполнено подписью к иконке
    title: "Актуальный дизайн",
    p: "Всегда современный внешний вид, соответствующий трендам",
    style: "leftCorner"
  },
  {
    id:2,
    // svg: "",
    textBadge: "Шаблоны",
    title: "Тематические шаблоны",
    p: "Каждый шаблон создан под потребности бизнеса любой сферы",
    style: "rightCorner"
  },
  {
    id:3,
    // svg: "",
    textBadge: "Выгода",
    title: "Абсолютная выгода",
    p: "За одну сумму Вы получаете целый набор инструментов для бизнеса",
    style: "leftCorner"
  },
  {
    id:4,
    // svg: "",
    textBadge: "Поддержка",
    title: "Поддержка 24/7",
    p: "Оперативно поможем и подскажем, а при Вашем желании - доработаем",
    style: "rightCorner"
  }
];


function Advantages (props) {


    return (
      <div className="advantagers__box">

        <div className="advantagers__header">
          <h2 className="advantagers__header-text">
            Преимущества
          </h2>

          <Link to="/about" className="advantages__header-link">
            <h2 className='advantages__sub-header'>Узнать больше о компании</h2>
            <img src={MoreIcon} alt="more icon" style={{width:"12px", height: "12px"}} className="advantages__more-icon"/>
          </Link>

        </div>

        <div className="advantages__card-list">

            {
              cardValue.map((object) => 
                <div className={object.style + " card-advantsges"} key={object.id}>
                
                <div className="card-advantsges__badge">
                  <img src={object.svg}/>
                  <span className="card-advantsges__badge-text">{object.textBadge}</span>
                </div>

                <div className="card-advantsges__text">
                    <span className="card-advantsges__text-title">{object.title}</span>
                    <p className="card-advantsges__text-p" >{object.p}</p>
                </div>

            </div>
              
              )
            }
        </div>

      </div>
    );
}

export default Advantages