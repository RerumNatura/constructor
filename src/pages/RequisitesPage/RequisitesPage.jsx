import React from "react";
import "./RequisitesPage.css";

function RequisitesPage() {
  const requisites = {
    general: [
      {
        label: "Полное наименование",
        value: "Общество с ограниченной ответственностью «СофтТек»",
      },
      { label: "Сокращенное наименование", value: "ООО «СофтТек»" },
    ],
    management: [
      { label: "Учредитель", value: "Юлдашев Рустам Муратханович" },
      { label: "Генеральный директор", value: "Юлдашев Рустам Муратханович" },
    ],
    legal: [
      { label: "ИНН", value: "1800024010" },
      { label: "КПП", value: "180001001" },
      { label: "ОГРН", value: "1241800012860" },
      {
        label: "Юридический адрес",
        value:
          "426039, Удмуртская Республика, г.о. Город Ижевск, г. Ижевск, ш. Воткинское, зд. 170Е, помещ. 19, офис 817",
      },
      {
        label: "Почтовый адрес",
        value:
          "426039, Удмуртская Республика, г.о. Город Ижевск, г. Ижевск, ш. Воткинское, зд. 170Е, помещ. 19, офис 817",
      },
    ],
    banking: [
      { label: "Расчётный счёт", value: "40702810600100161536" },
      { label: "Банк получателя", value: 'ООО "Бланк банк"' },
      { label: "БИК банка", value: "044525801" },
      { label: "Корреспондентский счёт", value: "30101810645250000801" },
    ],
  };

  const Section = ({ title, items }) => (
    <section className="requisites__section">
      <h2 className="requisites__title">{title}</h2>
      <dl>
        {items.map((item, index) => (
          <div key={index} className="requisites__item">
            <dt className="requisites__item-label">{item.label}</dt>
            <dd className="requisites__item-value">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );

  return (
    <div className="requisites">
      {" "}
      <title>Реквизиты СофтТек</title>
      <meta
        name="description"
        content="Реквизиты СофтТек для клиентов и партнеров"
      />
      <meta name="keywords" content="СофтТек, реквизиты" />
      <header className="requisites__header">
        <h1>Реквизиты</h1>
      </header>
      <main className="requisites__main">
        <Section title="Общие сведения" items={requisites.general} />
        <Section title="Руководство" items={requisites.management} />
        <Section title="Юридическая информация" items={requisites.legal} />
        <Section title="Банковские реквизиты" items={requisites.banking} />
      </main>
    </div>
  );
}

export default RequisitesPage;
