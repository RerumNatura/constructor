import "./Spheres.css";

import React from "react";

import shop from "./shop.svg"
import school from "./school.svg"
import money from "./money.svg"
import med from "./med.svg"
import delivery from "./delivery.svg"
import business from "./business.svg"



  const cardValue = [
    { id: 1, title: "Автосервисы/автосалоны", style: "leftCorner", svg: shop },
    { id: 2, title: "Секции/кружки", style: "rightCorner", svg: school },
    { id: 3, title: "Отели/глэмпинги", style: "leftCorner", svg: money  },
    { id: 4, title: "Клиники", style: "rightCorner", svg: med },
    { id: 5, title: "Фитнес-залы", style: "leftCorner", svg:business },
    {
      id: 6,
      title: "Бьюти-студии/косметические процедуры",
      style: "rightCorner",
      svg: business,
    },
    { id: 7, title: "Частные эксперты/консультанты", style: "leftCorner", svg: shop },
    { id: 8, title: "Кафе/доставка еды", style: "rightCorner", svg:delivery },
    { id: 9, title: "Цветочные магазины", style: "leftCorner", svg:shop },
    { id: 10, title: "Интернет-магазины", style: "rightCorner", svg:shop },
    { id: 11, title: "ЖРП", style: "leftCorner", svg: money },
  ];



export default function Spheres (props) {


    return (
      <div className="spheres__box">

        <div className="spheres__header">
          <h2 className="spheres__header-text">
            Сферы применеия
          </h2>
        </div>

        <div className="spheres__card-list">

            {
              cardValue.map((object) => 
                <div className="card-spheres" key={object.id}>
                
                <div className={object.style + " card-spheres__badge"}>
                  <img src={object.svg}/>
                </div>

                <div className="card-spheres__text">
                    <span className="card-spheres__text-title">{object.title}</span>
                </div>

            </div>
              
              )
            }
        </div>

      </div>
    );
}

