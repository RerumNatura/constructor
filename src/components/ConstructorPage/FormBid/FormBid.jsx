/* ──────────────────────────────────────────────────────────────────────
   File: src/components/ContactForm/ContactForm.tsx
   ────────────────────────────────────────────────────────────────────── */
import React, { useRef, useEffect, useState } from "react";
import { Formik, Field, Form, ErrorMessage, useField } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import ModalForm from "../../../components/ModalForm/ModalForm";
import "./FormBid.css";

/* --------------------------------------------------------------- */
/*                     Основной компонент формы                     */
/* --------------------------------------------------------------- */
function FormBid({
  header,
  text,
  onFormSubmit,
  prefilledEmail = "",
}) {
  const [chatId] = useState("-1001820850326"); // <-- ваш чат‑ID
  const [modalOpen, setIsModalOpen] = useState(false);

  /* -------------------------- Telegram -------------------------- */
  const sendMessage = async (values, resetForm) => {
    const token = import.meta.env.VITE_APP_TELEGRAM_BOT_TOKEN;

    const message = `Новая заявка:
Имя: ${values.name}
E‑mail: ${values.email}
Комментарий: ${values.comment}
${values.agreement ? "✅ Согласие на обработку персональных данных" : ""}`;

    fetch(
      `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(
        message
      )}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          setIsModalOpen(true);
          resetForm();
          if (onFormSubmit) {
            setTimeout(onFormSubmit, 4000);
          }
        } else {
          console.error("Telegram error:", data);
        }
      })
      .catch((e) => console.error("Network error:", e));
  };

  /* -------------------------- Yup schema -------------------------- */
  const validationSchema = Yup.object({
    name: Yup.string().required("Обязательное поле"),
    email: Yup.string()
      .email("Введите корректный e‑mail")
      .required("Обязательное поле"),
    comment: Yup.string().required("Обязательное поле"),
    agreement: Yup.boolean()
      .oneOf([true], "Необходимо согласие на обработку персональных данных")
      .required("Необходимо согласие на обработку персональных данных"),
  });

  /* -------------------------- Submit -------------------------- */
  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    sendMessage(values, resetForm);
    setSubmitting(false);
  };

  /* -------------------------- Custom textarea -------------------------- */
  const MyTextarea = (props) => {
    const [field] = useField(props);
    return (
      <textarea
        {...field}
        className="form-bid__input"
        rows={4}
        placeholder="Комментарий"
      />
    );
  };

  return (
    <div className="form-bid__box">

                <div className="form-bid__header">
          <h2 className="form-bid__header-text">Оставьте заявку</h2>

          <h2 className="form-bid__sub-header">
          Сделайте бизнес сильнее сейчас
Мы ответим на все вопросы. Мы поможем Вам создать действительно эффектный и эффективный сайт, привлекающий и внимание, и клиентов.
        </h2>
        </div>


            <div className="form-bid__container">
      {modalOpen && <ModalForm onClose={() => setIsModalOpen(false)} />}

      {header && <p className="form-bid__title">{header}</p>}
      <p className="form-bid__text">{text}</p>

      <div className="form-bid__block">
        <Formik
          initialValues={{
            name: "",
            email: prefilledEmail,
            comment: "",
            agreement: false,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="form-bid__inner">
              {/* ---------- Имя ---------- */}
              <label className="form-bid__field">
                <Field
                  type="text"
                  name="name"
                  className="form-bid__input"
                  placeholder="Имя"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="form-bid__error"
                />
              </label>

              {/* ---------- E‑mail ---------- */}
              <label className="form-bid__field">
                <Field
                  type="email"
                  name="email"
                  className="form-bid__input"
                  placeholder="E‑mail"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="form-bid__error"
                />
              </label>

              {/* ---------- Комментарий ---------- */}
              <label className="form-bid__field">
                <MyTextarea name="comment" />
                <ErrorMessage
                  name="comment"
                  component="div"
                  className="form-bid__error"
                />
              </label>

              {/* ---------- Чекбокс и кнопка ---------- */}
              <div className="form-bid__checkbox-section">
                <div className="form-bid__checkbox-wrapper">
                  <label className="form-bid__checkbox-label">
                    <Field
                      type="checkbox"
                      name="agreement"
                      className="form-bid__checkbox"
                    />
                    <span>
                      Выражаю согласие с содержанием{" "}
                      <Link to="/privacy_policy" className="form-bid__link">
                        Политики конфиденциальности
                      </Link>{" "}
                      и{" "}
                      <Link to="/user_agreement" className="form-bid__link">
                        Соглашения об обработке персональных данных
                      </Link>
                      <span style={{ color: "red" }}> *</span>
                    </span>
                  </label>
                </div>

                {/* Ошибка чекбокса */}
                <ErrorMessage
                  name="agreement"
                  component="div"
                  className="form-bid__error"
                />

                {/* Кнопка отправки */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="form-bid__btn"
                >
                  Оcтавить заявку
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
    </div>
  );
}

/* --------------------------------------------------------------- */
export default FormBid;
