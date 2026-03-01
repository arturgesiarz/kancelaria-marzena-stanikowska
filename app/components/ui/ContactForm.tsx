"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { content } from "@/app/lib/content";

const { contact: c } = content;

const validationSchema = Yup.object({
  firstName: Yup.string().required("Imię jest wymagane"),
  lastName: Yup.string().required("Nazwisko jest wymagane"),
  phone: Yup.string().matches(/^[+\d\s\-()]{7,}$/, "Nieprawidłowy numer telefonu"),
  subject: Yup.string().required(),
  message: Yup.string().min(10, "Wiadomość jest za krótka").required("Wiadomość jest wymagana"),
});

const inputClass =
  "w-full border border-[#ddd8cc] rounded-lg px-4 py-3 text-sm text-navy-900 placeholder:text-[#a0a0a0] focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-colors";

const errorClass = "mt-1 text-xs text-red-500";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      phone: "",
      subject: c.form.subjects[0],
      message: "",
    },
    validationSchema,
    onSubmit: (_values, { resetForm }) => {
      // Placeholder – integrate with backend/email service
      setSent(true);
      resetForm();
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
        <div className="flex flex-wrap gap-2">
          {c.form.subjects.map((s) => (
            <label key={s} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="subject"
                value={s}
                checked={formik.values.subject === s}
                onChange={() => formik.setFieldValue("subject", s)}
                className="accent-gold-500 w-4 h-4 cursor-pointer"
              />
              <span className={`text-sm font-medium transition-colors ${
                formik.values.subject === s ? "text-gold-500" : "text-[#4a5568] group-hover:text-navy-900"
              }`}>
                {s}
              </span>
            </label>
          ))}
        </div>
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
  );
}
