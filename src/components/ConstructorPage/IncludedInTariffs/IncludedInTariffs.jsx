import "./IncludedInTariffs.css";
import checkMark from "./checkMark.svg"

const cardValue = [
  {
    "id": 1,
    "title": "Сайт",
    "style" : "borderBottom",
    "main": "Ваш надежный инструмент"
  },
  {
    "id": 2,
    "title": "Хостинг",
    "style" : "borderBottom borderLeftRight",
    "main": "Для безопасного хранения сайта"
  },
  {
    "id": 3,
    "title": "Почта",
    "style" : "borderBottom",
    "main": "Для общения с клиентами"
  },
  {
    "id": 4,
    "title": "Админка",
    "style" : "",
    "main": "Для работы с контентом сайта"
  },
  {
    "id": 5,
    "title": "SEO",
    "style" : "borderLeftRight",
    "main": "Для настройки под поисковики"
  }
]

export default function IncludedInTariffs (props) {
    return (
      <div className="includedInTariffs__box">
        <div className="includedInTariffs__header">
          <h2 className="includedInTariffs__header-text">
            Что входит в любой тариф
          </h2>
        </div>

        <div className="includedInTariffs__card-list">
          {cardValue.map((obj) => (
            <div className={obj.style + " card-included"}  key={obj.id}>
              <div className="svg">
                <img src={checkMark} alt="галочка" />
              </div>

              <div className="card-included__text">
                <span className="card-included__text-title">{obj.title}</span>
                <p className="card-included__text-p">
                  {obj.main}
                </p>

              </div>
            </div>
          ))}
        </div>
      </div>
    );
}

