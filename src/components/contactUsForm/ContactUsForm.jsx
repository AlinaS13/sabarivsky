import { Formik, Form, Field } from "formik";
import styles from "./ContactUsForm.module.scss";
import * as yup from "yup";
import { Report } from "notiflix/build/notiflix-report-aio";
import axios from "axios";

const normalizePhone = (value = "") => {
  const trimmedValue = value.trim();
  const hasLeadingPlus = trimmedValue.startsWith("+");
  const digitsOnly = trimmedValue.replace(/\D/g, "");

  return `${hasLeadingPlus ? "+" : ""}${digitsOnly}`.slice(0, 13);
};

const normalizeName = (value = "") =>
  value.replace(/[^a-zA-Zа-яА-ЯІіЇїЄєҐґ' -]/g, "").replace(/\s+/g, " ");

const SignupSchema = yup.object().shape({
  name: yup
    .string()
    .transform((value) => value?.replace(/\s+/g, " ").trim() || "")
    .required("Будь ласка введіть Ваше ім'я")
    .matches(
      /^[a-zA-Zа-яА-ЯІіЇїЄєҐґ' -]+$/,
      "Ім'я може містити лише літери, пробіл, апостроф або дефіс"
    )
    .min(2, "Ім'я має містити щонайменше 2 символи")
    .max(30, "Ім'я не повинно перевищувати 30 символів"),
  phone: yup
    .string()
    .transform((value) => normalizePhone(value))
    .required("Будь ласка введіть Ваш телефон")
    .matches(/^\+?\d{10,13}$/, "Введіть коректний номер телефону"),
});

export const ContactUsForm = ({ onClick, isOpen }) => {
  const reportConfig = {
    className: "notiflix-report",
    svgSize: "32px",
    borderRadius: "8px",
    messageMaxLength: 1923,
    plainText: false,
    backgroundColor: "#000000",
    position: "center",
    backOverlayClickToClose: true,
  };

  const sendLead = async (userData) => {
    const response = await axios.post("/.netlify/functions/send-telegram", {
      name: userData.name,
      phone: normalizePhone(userData.phone),
    });

    if (!response.data?.ok) {
      throw new Error("Netlify Telegram request failed");
    }

    return response;
  };

  const handleContactUs = async (userData, actions) => {
    try {
      await sendLead(userData);

      Report.success(
        "Дякуємо за довіру!",
        "Очікуйте дзвінка від наших фахівців",
        "Ok",
        {
          ...reportConfig,
          success: {
            svgColor: "#D6B171",
            titleColor: "#ffffff",
            messageColor: "#ffffff",
            buttonColor: "#18120d",
            buttonBackground: "#D6B171",
            backOverlayColor: "rgba(214,177,113,0.18)",
            rtl: false,
          },
        }
      );

      actions.resetForm();

      if (isOpen) {
        onClick();
      }
    } catch (error) {
      Report.failure(
        "Заявка не відправилась",
        "Перевірте налаштування Telegram бота або спробуйте ще раз пізніше.",
        "Ok",
        {
          ...reportConfig,
          failure: {
            svgColor: "#D6B171",
            titleColor: "#ffffff",
            messageColor: "#ffffff",
            buttonColor: "#18120d",
            buttonBackground: "#D6B171",
            backOverlayColor: "rgba(214,177,113,0.18)",
            rtl: false,
          },
        }
      );
    } finally {
      actions.setSubmitting(false);
    }
  };
  return (
    <Formik
      validationSchema={SignupSchema}
      initialValues={{
        name: "",
        phone: "",
      }}
      validateOnBlur
      validateOnChange
      onSubmit={(userData, actions) => handleContactUs(userData, actions)}
    >
      {({
        values,
        errors,
        touched,
        handleBlur,
        isValid,
        handleSubmit,
        dirty,
        isSubmitting,
        setFieldValue,
      }) => {
        return (
          <Form className={styles.contactUsForm}>
            <div className={styles.contactUscontactUsFieldWrp}>
              <label className={styles.contactUsLabel}>
                <Field
                  autoComplete="off"
                  type="text"
                  name="name"
                  placeholder="Ваше ім’я"
                  maxLength="30"
                  onChange={(event) =>
                    setFieldValue("name", normalizeName(event.target.value))
                  }
                  onBlur={handleBlur}
                  value={values.name}
                  className={`${styles.contactUsField} ${
                    errors.name && touched.name ? styles.error : ""
                  } ${!errors.name && touched.name ? styles.success : ""}`}
                />
                {touched.name && errors.name && (
                  <p className={styles.errorMessage}>{errors.name}</p>
                )}
              </label>
              <label className={styles.contactUsLabel}>
                <Field
                  autoComplete="off"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  maxLength="13"
                  placeholder="Номер телефону"
                  onChange={(event) =>
                    setFieldValue("phone", normalizePhone(event.target.value))
                  }
                  onBlur={handleBlur}
                  value={values.phone}
                  className={`${styles.contactUsField} ${
                    errors.phone && touched.phone ? styles.error : ""
                  } ${!errors.phone && touched.phone ? styles.success : ""}`}
                />
                {touched.phone && errors.phone && (
                  <p className={styles.errorMessage}>{errors.phone}</p>
                )}
              </label>
            </div>
            <button
              type="submit"
              disabled={!isValid || !dirty || isSubmitting}
              onClick={handleSubmit}
              className={`${styles.contactUsSubmitBtn} app-btn app-btn-block`}
            >
              {isSubmitting ? "Надсилання..." : "Надіслати"}
            </button>
          </Form>
        );
      }}
    </Formik>
  );
};
