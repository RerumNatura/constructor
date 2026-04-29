import { object } from "yup";
import "./advantages.css";

import Rocket from "./Rocket.svg"
import React from "react";
import { Link } from "react-router-dom";
import MoreIcon from '../../../assets/icons/more.svg' 
  ; 



  const cardValue = [
  {
    id:1,
    // svg: Rocket,                
    textBadge: "Дизайн",          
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


export default function Advantages (props) {


    return (
      <div className="advantages__box">

        <div className="advantages__header">
          <h2 className="advantages__header-text">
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
                <div className={object.style + " card-advantages"} key={object.id}>
                
                <div className="card-advantages__badge">
                  <img src={object.svg}/>
                  <span className="card-advantages__badge-text">{object.textBadge}</span>
                </div>

                <div className="card-advantages__text">
                    <span className="card-advantages__text-title">{object.title}</span>
                    <p className="card-advantages__text-p" >{object.p}</p>
                </div>

            </div>
              
              )
            }
        </div>

      </div>
    );
}

