"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { content } from "@/app/lib/content";
import { contact as siteContact } from "@/app/lib/siteConfig";
import OptionSelect from "./OptionSelect";

const { contact: c } = content;

const validationSchema = Yup.object({
  firstName: Yup.string().required("Imię jest wymagane"),
  lastName: Yup.string().required("Nazwisko jest wymagane"),
  email: Yup.string().email("Nieprawidłowy adres e-mail").required("Adres e-mail jest wymagany"),
  phone: Yup.string().matches(/^[+\d\s\-()]{7,}$/, "Nieprawidłowy numer telefonu"),
  subject: Yup.string().required(),
  message: Yup.string().min(10, "Wiadomość jest za krótka").required("Wiadomość jest wymagana"),
});

const inputClass =
  "w-full border border-[#ddd8cc] rounded-lg px-4 py-3 text-sm text-navy-900 placeholder:text-[#a0a0a0] focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-colors";

const errorClass = "mt-1 text-xs text-red-500";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [showServicePopup, setShowServicePopup] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: c.form.subjects[0],
      message: "",
    },
    validationSchema,
    onSubmit: async () => {
      setShowServicePopup(true);
    },
  });

  if (sent) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
        <div className="w-16 h-16 rounded-full bg-gold-500/15 flex items-center justify-center">
          <svg className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-navy-900">{c.form.successHeading}</h3>
        <p className="text-[#4a5568]">{c.form.successText}</p>
        <button
          onClick={() => setSent(false)}
          className="mt-4 text-sm text-gold-500 font-semibold hover:underline cursor-pointer"
        >
          {c.form.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <>
      {showServicePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 backdrop-blur-sm px-4">
          <div className="bg-cream-50 rounded-2xl shadow-2xl max-w-sm w-full p-8 flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gold-500/15 flex items-center justify-center">
              <svg className="w-7 h-7 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-navy-900">Serwis tymczasowo niedostępny</h3>
            <p className="text-sm text-[#4a5568] leading-relaxed">
              Przepraszamy, aktualnie nie możemy przyjmować wiadomości e-mail. Prosimy o kontakt telefoniczny.
            </p>
            <a
              href={`tel:${siteContact.phone.replace(/\s/g, "")}`}
              className="text-lg font-bold text-gold-500 hover:text-gold-400 transition-colors"
            >
              {siteContact.phone}
            </a>
            <button
              onClick={() => setShowServicePopup(false)}
              className="mt-2 bg-navy-900 hover:bg-navy-800 text-cream-50 font-semibold px-8 py-3 rounded-lg transition-colors text-sm cursor-pointer"
            >
              Zamknij
            </button>
          </div>
        </div>
      )}
      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-navy-900 mb-1.5">
            {c.form.firstName}
          </label>
          <input
            type="text"
            {...formik.getFieldProps("firstName")}
            placeholder="Jan"
            className={inputClass}
          />
          {formik.touched.firstName && formik.errors.firstName && (
            <p className={errorClass}>{formik.errors.firstName}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-navy-900 mb-1.5">
            {c.form.lastName}
          </label>
          <input
            type="text"
            {...formik.getFieldProps("lastName")}
            placeholder="Kowalski"
            className={inputClass}
          />
          {formik.touched.lastName && formik.errors.lastName && (
            <p className={errorClass}>{formik.errors.lastName}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-navy-900 mb-1.5">
          {c.form.email}
        </label>
        <input
          type="email"
          {...formik.getFieldProps("email")}
          placeholder="jan.kowalski@gmail.com"
          className={inputClass}
        />
        {formik.touched.email && formik.errors.email && (
          <p className={errorClass}>{formik.errors.email}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-navy-900 mb-1.5">
          {c.form.phone}
        </label>
        <input
          type="tel"
          {...formik.getFieldProps("phone")}
          placeholder="+48 000 000 000"
          className={inputClass}
        />
        {formik.touched.phone && formik.errors.phone && (
          <p className={errorClass}>{formik.errors.phone}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-navy-900 mb-2">
          {c.form.subjectLabel}
        </label>
        <OptionSelect
          options={c.form.subjects}
          value={formik.values.subject}
          onChange={(val) => formik.setFieldValue("subject", val)}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-navy-900 mb-1.5">
          {c.form.message}
        </label>
        <textarea
          rows={5}
          {...formik.getFieldProps("message")}
          placeholder="Opisz krótko swoją sprawę..."
          className={`${inputClass} resize-none`}
        />
        {formik.touched.message && formik.errors.message && (
          <p className={errorClass}>{formik.errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={formik.isSubmitting}
        className="self-end bg-gold-500 hover:bg-gold-400 disabled:opacity-60 text-navy-900 font-semibold px-8 py-3.5 rounded-lg transition-colors duration-200 text-sm cursor-pointer"
      >
        {c.form.submit}
      </button>
      </form>
    </>
  );
}
