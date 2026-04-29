// src/components/Banner/Banner.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

import "./Banner.css";

/* -------------------------------------------------
   Компоненты, которые уже есть в проекте
   ------------------------------------------------- */
import Modal from "../../../components/Modal/Modal";                     // ваш компонент‑модалка
import FormComponent from "../../../components/FormComponent/FormComponent"; // форма, которая открывается в модалке

function Banner() {
  /* ---------- 1️⃣ Состояние модального окна ---------- */
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal   = () => setIsModalOpen(true);
  const closeModal  = () => setIsModalOpen(false);

  /* ---------- 2️⃣ Что делаем после успешной отправки формы ---------- */
  const handleFormSuccess = () => {
    closeModal();                     // закрываем модалку
    // При желании можно добавить toast/alert и т.п.
  };

  return (
    <div className="banner__container">
      <div className="banner__box">
        <h1 className="banner__header">
          Надежный и красивый сайт в конструкторе от 690 ₽
        </h1>

        <h2 className="banner__sub-header">
Сайт - это не картинка, а инструмент для бизнеса.
Лендинг? Интернет-магазин? Многостраничник?
Создайте любое решение без программистов за 15 минут
        </h2>

        {/* ---------- 3️⃣ Кнопка, открывающая модалку ---------- */}
        <button className="banner__button" onClick={openModal}>
          Обсудить проект
        </button>
      </div>

      {/* ---------- 4️⃣ Модальное окно с формой ---------- */}
      {isModalOpen && (
        <Modal closeModal={closeModal}>
          <div className="formModal__content">
            <FormComponent
              header="Оставьте заявку"
              showServices={true}      // те же настройки, что в футере
              onFormSubmit={handleFormSuccess}
            />
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Banner;
