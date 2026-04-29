/* FAQ.jsx (или FAQ.tsx, если хотите типизацию) */
import React, { useState } from "react";
import "./FAQ.css";
import plus from "./plus.svg";

const initialCards = [
{
id:"01",
question: "Сайт будет доступен на всех устройствах?",
answer: "Да! Мы используем адаптивный дизайн для всех шаблонов - все сайты будут корректно работать и отображаться и на смартфонах, и на настольных компьютерах.",
},

{
id:"02",
question: "Сколько нужно времени на создание сайта?",
answer: "Как правило, для старта работы потребуется не более 15 минут.",
},

{
id:"03",
question: "Данные сайта будут в безопасности?",
answer: "Безусловно. Все сервисы работают на оборудовании на территории РФ. Также вместе с сайтом Вы получите SSL сертификат, резервное копирование и полноценную защиту от злоумышленников.",
},

{
id:"04",
question: "Входит ли в тариф домен?",
answer: "Да! Сразу после создания Ваш сайт будет доступен по адресу site.softtechgroup.ru, где site - это название Вашего бренда.",
},

{
id:"05",
question: "Доступны ли интеграции?",
answer: "Да, сайт позволяет подключить безграничное количество сервисов. Временно это осуществляется с нашей помощью, в дальнейшем Вы сможете делать это самостоятельно.",
},

{
id:"06",
question: "Можно ли перейти с тарифа на тариф?",
answer: "Конечно, мы создавали конструктор для того, чтобы бизнес начинался просто и мог расти. Для перехода на другой тариф Вам нужно выбрать подходящий в личном кабинете.",
},

];

export default function FAQ() {
  /* В каждый объект добавляем два «изменяемых» свойства:
     • angel – угол (0 / 45)  
     • isVisible – открыто ли ответное поле */
  const [cards, setCards] = useState(
    initialCards.map((c) => ({
      ...c,
      angel: 0,          // стартовый угол
      isVisible: false, // ответ скрыт
    }))
  );

  /** Переключаем оба свойства одновременно */
  const toggleCard = (id) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              // Если сейчас 0 °, ставим 45 °, иначе возвращаем 0 °
              angel: c.angel === 0 ? 45 : 0,
              // Инвертируем флаг видимости
              isVisible: !c.isVisible,
            }
          : c
      )
    );
  };

  return (
    <div className="faq__box">
      <div className="faq__header">
        <h2 className="faq__header-text">Часто задаваемые вопросы</h2>
      </div>

      <div className="faq__card-list">
        {cards.map((c) => (
          <div className="card-faq" key={c.id}>
           
              <div className="card-faq__question" >
                            <div className="card-faq__header">
              <div className="card-faq__text">
                <span className="card-faq__text-title">{c.question}</span>
              </div>

              <div className="plus">
                <img
                  src={plus}
                  alt="развернуть"
                  role="button"
                  aria-expanded={c.isVisible}
                  aria-controls={`answer-${c.id}`}
                  style={{
                    transform: `rotate(${c.angel}deg)`,
                    transition: "transform .2s ease",
                    cursor: "pointer",
                  }}
                  onClick={() => toggleCard(c.id)}
                />
              </div>
              </div>
            </div>

            {/* -------------------- Ответ (учитываем isVisible) -------------------- */}
            <div
              id={`answer-${c.id}`}
              className="card-faq__answer"
              style={{
                display: c.isVisible ? "block" : "none",
                color : "#7D7D7D" ,
                maxHeight: "500px" ,
                overflow: "hidden",
                transition: "max-height .3s ease, display .3s ease",
                marginTop: c.isVisible ? "8px" : "0",
              }}
            >
              {c.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
