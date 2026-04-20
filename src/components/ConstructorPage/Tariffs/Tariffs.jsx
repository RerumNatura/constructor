import React, { useState } from "react";
import "./Tariffs.css";
import Modal from "@/components/Modal/Modal";
import FormComponent from "@/components/FormComponent/FormComponent";
import marker from "./marker.svg"
import VideoBigContent from "../../../assets/video/video-big.mp4"; // вынесеноd

export default function Tariffs() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  const handleFormSuccess = () => {
    closeModal();
  };

  return (
    <div className="tariffs__box">
      <div className="tariffs__header">
        <h2 className="tariffs__header-text">
          Гибкие тарифы под задачи бизнеса
        </h2>
      </div>

      <div className="tariffs__cards-list">
        <div className="card">
          <div className="card__header">
            <div className="card__header-badge">
              Для малого бизнеса
            </div>

            <h2 className="card__header-title">Старт</h2>

            <p className="card__header-text">
              Подходит для базового присутствия в digital и тестирования каналов
              без перегрузки бюджета.
            </p>
          </div>
          <div className="hr"></div>

          <div className="card__main ">
            <h2 className="card__main-title">
              35 000 ₽ <span>/ мес</span>
            </h2>

            <button
              className="card__main-button"
              onClick={() => openModal()}
            >
              Подключить тариф
            </button>
          </div>
          <div className="hr"></div>

          <div className="card__footer" >
            <div card__footer-list>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Аудит текущего состояния проекта</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Базовая стратегия на месяц</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>До 10 задач в работе</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Ежемесячный отчет с метриками</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Поддержка в рабочее время</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Поддержка в рабочее время</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Поддержка в рабочее время</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Поддержка в рабочее время</span>
                </div>
            </div>
          </div>
        </div>
                <div className="card best">
          <div className="card__header">
            <div className="card__header-badge">
              Для малого бизнеса 
            </div>

            <h2 className="card__header-title">Старт</h2>

            <p className="card__header-text">
              Подходит для базового присутствия в digital и тестирования каналов
              без перегрузки бюджета.
            </p>
          </div>
          <div className="hr"></div>

          <div className="card__main ">
            <h2 className="card__main-title">
              35 000 ₽ <span>/ мес</span>
            </h2>

            <button
              className="card__main-button"
              onClick={() => openModal()}
            >
              Подключить тариф
            </button>
                <video className="retr" width="100%" loop autoPlay muted playsInline>
                    <source src={VideoBigContent} type="video/mp4" />
                </video>
          </div>
          <div className="hr">
          </div>

          <div className="card__footer" >
            <div card__footer-list>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Глубокая аналитика и прогнозирование</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>15 ГБ места|1 ядро|2 ГБ ОП</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>15 ГБ места | 1 ядро | 2 ГБ ОП</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Ежемесячный отчет с метриками</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Поддержка в рабочее время</span>
                </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card__header">
            <div className="card__header-badge">
              Для малого бизнеса
            </div>

            <h2 className="card__header-title">Старт</h2>

            <p className="card__header-text">
              Подходит для базового присутствия в digital и тестирования каналов
              без перегрузки бюджета.
            </p>
          </div>
          <div className="hr"></div>

          <div className="card__main ">
            <h2 className="card__main-title">
              35 000 ₽ <span>/ мес</span>
            </h2>

            <button
              className="card__main-button"
              onClick={() => openModal()}
            >
              Подключить тариф
            </button>
          </div>
          <div className="hr"></div>

          <div className="card__footer" >
            <div card__footer-list>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Аудит текущего состояния проекта</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Базовая стратегия на месяц</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>До 10 задач в работе</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Ежемесячный отчет с метриками</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Поддержка в рабочее время</span>
                </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card__header">
            <div className="card__header-badge">
              Для малого бизнеса
            </div>

            <h2 className="card__header-title">Старт</h2>

            <p className="card__header-text">
              Подходит для базового присутствия в digital и тестирования каналов
              без перегрузки бюджета.
            </p>
          </div>
          <div className="hr"></div>

          <div className="card__main ">
            <h2 className="card__main-title">
              35 000 ₽ <span>/ мес</span>
            </h2>

            <button
              className="card__main-button"
              onClick={() => openModal()}
            >
              Подключить тариф
            </button>
          </div>
          <div className="hr"></div>

          <div className="card__footer" >
            <div card__footer-list>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Аудит текущего состояния проекта</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Базовая стратегия на месяц</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>До 10 задач в работе</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Ежемесячный отчет с метриками</span>
                </div>
                <div className="itemList">
                    <div className="itemList-icon">
                        <img src={marker} alt="icon " />
                    </div>
                    <span>Поддержка в рабочее время</span>
                </div>
            </div>
          </div>
        </div>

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
