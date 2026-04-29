import React, { useState } from "react";
import "./Tariffs.css";
import Modal from "@/components/Modal/Modal";
import FormComponent from "@/components/FormComponent/FormComponent";
import marker from "./marker.svg"
import VideoBigContent from "../../../assets/video/video-big.mp4"; // вынесеноd

const cardValue = [
  {
    badge:"Для малого бизнеса",
    title:"Старт",
    description:"фактически лендинг + пара технических страниц (политика, соглашение и 404)",
    price:"690 ₽",
    oldPice:"990 ₽",
    isBest: false,
    itemList: [
      "Страницы: ≤ 10",
      "Хостинг: 15 ГБ места|1 ядро|2 ГБ ОП ",
      "Панель администрирования",
      "Поддержка СофтТек",
      "Подключение домена",
      "SSL сертификат",
      "Уведомления на почту",
    ],
  },
  {
    badge:"Для среднего бизнеса",
    title:"Развитие",
    description:"корпоративный сайт",
    price:"1 190 ₽",
    oldPice:"2 090 ₽",
    isBest: true,
    itemList: [
      "Страницы: ≤ 50",
      "Хостинг: 30 ГБ места|2 ядра|4 ГБ ОП ",
      "Панель администрирования",
      "Поддержка СофтТек",
      "Подключение домена",
      "SSL сертификат",
      "Уведомления на почту",
      "SEO настройка",
      "Новости",
      "Калькулятор",
      "Попап-окна",
    ],
  },
  {
    badge:"Для среднего бизнеса",
    title:"Перспектива",
    description:"интернет-магазин",
    price:"2 090 ₽",
    oldPice:"3 490 ₽",
    isBest: false,
    itemList: [
      "Страницы: ≤ 100",
      "Хостинг: 60 ГБ места|2 ядра|3 ГБ ОП ",
      "Панель администрирования",
      "Поддержка СофтТек",
      "Подключение домена",
      "SSL сертификат",
      "Уведомления на почту",
      "SEO настройка",
      "Новости",
      "Калькулятор",
      "Попап-окна",
      "Каталог",
      "Корзина",
      "Квиз",
      "Избранное/сравнение",
    ],
  },
  {
    badge:"Для крупного бизнеса",
    title:"Масштаб",
    description:"крупный интернет-магазин или платформа",
    price:"4 990 ₽",
    oldPice:"6 290 ₽",
    isBest: false,
    itemList: [
      "Страницы: ≤ 100",
      "Хостинг: 60 ГБ места|2 ядра|3 ГБ ОП ",
      "Панель администрирования",
      "Поддержка СофтТек",
      "Подключение домена",
      "SSL сертификат",
      "Уведомления на почту",
      "SEO настройка",
      "Новости",
      "Калькулятор",
      "Попап-окна",
      "Каталог",
      "Корзина",
      "Квиз",
      "Избранное/сравнение",
      "Прием платежей",
      "Чат-бот",
      "Интеграция с CRM",
    ],
  },
] 

export default function Tariffs() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  const handleFormSuccess = () => {
    closeModal();
  };

    const [curr, setCurr] = useState(0);
  
    const prev = () =>
      setCurr(c => (c === 0 ? slides.length - 1 : c - 1));
    const next = () =>
      setCurr(c => (c === slides.length - 1 ? 0 : c + 1));

  return (
    <div className="tariffs__box">
      <div className="tariffs__header">
        <h2 className="tariffs__header-text">
          Гибкие тарифы под задачи бизнеса
        </h2>
      </div>

      <div className="tariffs__cards-list">
        {cardValue.map((obj) =>
                <div className={obj.isBest ? "card best" : "card"}>
          <div className="card__header">
            <div className="card__header-badge">
              {obj.badge} 
            </div>

            <h2 className="card__header-title">{obj.title}</h2>

            <p className="card__header-text">
              {obj.description}
            </p>
          </div>
          <div className="hr"></div>

          <div className="card__main ">
            <h2 className="card__main-title">
              {obj.price}<span className="price-old"> {obj.oldPice}</span> <span className="price-period">/ мес</span>
            </h2>

            <button
              className="card__main-button"
              onClick={() => openModal()}
            >
              Подключить тариф
            </button>
       {  obj.isBest ? <video className="card-video" width="100%" loop autoPlay muted playsInline>
                    <source src={VideoBigContent} type="video/mp4" />
                </video> : <div></div>}
          </div>
          <div className="hr">
          </div>

          <div className="card__footer" >
            <div >
              {(obj.itemList).map((item) =>
                              <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>{item}</span>
                </div>
            )}
            </div>
          </div>
        </div>
      )}
      </div>

      

      {isModalOpen && (
        <Modal closeModal={closeModal}>
          <div className="formModal__content">
            <FormComponent
              header="Оставьте заявку"
              showServices={true}
              onFormSubmit={handleFormSuccess}
            />
          </div>
        </Modal>
      )}
    </div>
  );
}
