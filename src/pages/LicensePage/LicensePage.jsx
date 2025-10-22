import React, { useState } from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import ModalForm from "../../components/ModalForm/ModalForm";
import "./LicensePage.css";

function LicensePage() {
  const [modalOpen, setIsModalOpen] = useState(false);
  const [chatId] = useState("-1001820850326");

  const sendMessage = async (values, resetForm) => {
    const token = import.meta.env.VITE_APP_TELEGRAM_BOT_TOKEN;
    const text = `Лицензионное соглашение СофтТек
Фамилия: ${values.lastName}
Имя: ${values.firstName}
Отчество: ${values.middleName}
Компания: ${values.company}
ИНН: ${values.inn}
${values.agreement ? "✅ Согласие с лицензионным соглашением" : ""}`;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${text}`
      );
      const data = await response.json();

      if (data.ok) {
        setIsModalOpen(true);
        resetForm();
      } else {
        console.error("Failed to send message", data);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const validationSchema = Yup.object({
    lastName: Yup.string().required("Обязательное поле"),
    firstName: Yup.string().required("Обязательное поле"),
    middleName: Yup.string().required("Обязательное поле"),
    company: Yup.string().required("Обязательное поле"),
    inn: Yup.string()
      .matches(/^\d{10}$|^\d{12}$/, "ИНН должен содержать 10 или 12 цифр")
      .required("Обязательное поле"),
    agreement: Yup.boolean()
      .oneOf([true], "Необходимо согласие с лицензионным соглашением")
      .required("Необходимо согласие с лицензионным соглашением"),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    sendMessage(values, resetForm);
    setSubmitting(false);
  };

  return (
    <div className="license__container">
      {modalOpen && <ModalForm onClose={() => setIsModalOpen(false)} />}

      <div className="container">
        <div className="license__content">
          <h1 className="license__title">Лицензионное соглашение СофтТек</h1>
          <p className="license__subtitle">
            Ознакомьтесь с содержанием Лицензионного соглашения
          </p>

          <div className="license__document-container">
            <iframe
              src="https://docs.google.com/document/d/1lv9mu4jo4De_-wU8I8TQnU93VURfKHnxfPkHU_R1cHk/edit?usp=sharing&embedded=true"
              className="license__document"
              title="Лицензионное соглашение"
            />
          </div>

          <div className="license__form-container">
            <Formik
              initialValues={{
                lastName: "",
                firstName: "",
                middleName: "",
                company: "",
                inn: "",
                agreement: false,
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="license__form">
                  <div className="license__form-row">
                    <div className="license__form-field">
                      <Field
                        type="text"
                        name="lastName"
                        className="license__form-input"
                        placeholder="Фамилия"
                      />
                      <ErrorMessage
                        name="lastName"
                        component="div"
                        className="license__form-error"
                      />
                    </div>

                    <div className="license__form-field">
                      <Field
                        type="text"
                        name="firstName"
                        className="license__form-input"
                        placeholder="Имя"
                      />
                      <ErrorMessage
                        name="firstName"
                        component="div"
                        className="license__form-error"
                      />
                    </div>
                  </div>

                  <div className="license__form-row">
                    <div className="license__form-field">
                      <Field
                        type="text"
                        name="middleName"
                        className="license__form-input"
                        placeholder="Отчество"
                      />
                      <ErrorMessage
                        name="middleName"
                        component="div"
                        className="license__form-error"
                      />
                    </div>

                    <div className="license__form-field">
                      <Field
                        type="text"
                        name="company"
                        className="license__form-input"
                        placeholder="Компания"
                      />
                      <ErrorMessage
                        name="company"
                        component="div"
                        className="license__form-error"
                      />
                    </div>
                  </div>

                  <div className="license__form-field">
                    <Field
                      type="text"
                      name="inn"
                      className="license__form-input"
                      placeholder="ИНН"
                    />
                    <ErrorMessage
                      name="inn"
                      component="div"
                      className="license__form-error"
                    />
                  </div>

                  <div className="license__form-agreement">
                    <label className="license__form-checkbox-label">
                      <Field
                        type="checkbox"
                        name="agreement"
                        className="license__form-checkbox"
                      />
                      <span className="license__form-checkbox-text">
                        Нажимая на кнопку "Отправить", я подтверждаю
                        корректность внесённых мною данных и выражаю согласие с
                        данным Лицензионным соглашением.
                        <span style={{ color: "red" }}> *</span>
                      </span>
                    </label>
                    <ErrorMessage
                      name="agreement"
                      component="div"
                      className="license__form-error"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="license__form-btn"
                  >
                    Отправить
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LicensePage;
