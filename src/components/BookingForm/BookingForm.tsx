"use client";

import { useId } from "react";
import { useMutation } from "@tanstack/react-query";
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { FiAlertCircle } from "react-icons/fi";
import { postBooking } from "@/services/cars";
import { BookingRequest } from "@/types/car";
import css from "./BookingForm.module.css";

interface BookingFormProps {
  carId: string;
}

interface FieldConfig {
  name: keyof BookingRequest;
  label: string;
  type: "text" | "email";
  multiline?: boolean;
}

const INITIAL_VALUES: BookingRequest = { name: "", email: "", comment: "" };

const FIELDS: FieldConfig[] = [
  { name: "name", label: "Name*", type: "text" },
  { name: "email", label: "Email*", type: "email" },
  { name: "comment", label: "Comment", type: "text", multiline: true },
];

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .matches(/^[\p{L}][\p{L}' -]+$/u, "Please enter your name.")
    .required("Please enter your name."),
  email: Yup.string()
    .trim()
    .email("Please enter your email.")
    .required("Please enter your email."),
  comment: Yup.string().trim().required("Comment is required"),
});

export default function BookingForm({ carId }: BookingFormProps) {
  const fieldId = useId();

  const { mutateAsync } = useMutation({
    mutationFn: (booking: BookingRequest) => postBooking(carId, booking),
  });

  const handleSubmit = async (
    values: BookingRequest,
    { resetForm }: FormikHelpers<BookingRequest>,
  ) => {
    try {
      const data = await mutateAsync(validationSchema.cast(values));
      toast.success(data?.message ?? "Your car has been successfully booked!");
      resetForm();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ errors, touched, isSubmitting }) => (
        <Form className={css.form} noValidate>
          <div className={css.heading}>
            <h2 className={css.title}>Book your car now</h2>
            <p className={css.text}>
              Stay connected! We are always ready to help you.
            </p>
          </div>

          <div className={css.fields}>
            {FIELDS.map(({ name, label, type, multiline }) => {
              const id = `${fieldId}-${name}`;
              const errorId = `${id}-error`;
              const hasError = Boolean(touched[name] && errors[name]);

              return (
                <div key={name} className={css.field}>
                  <div
                    className={`${css.control} ${hasError ? css.invalid : ""}`}
                  >
                    <Field
                      id={id}
                      name={name}
                      type={multiline ? undefined : type}
                      as={multiline ? "textarea" : "input"}
                      autoComplete={multiline ? "off" : name}
                      placeholder=" "
                      aria-invalid={hasError}
                      aria-describedby={hasError ? errorId : undefined}
                      className={`${css.input} ${multiline ? css.textarea : ""}`}
                    />
                    <label htmlFor={id} className={css.label}>
                      {label}
                    </label>
                    {hasError && (
                      <FiAlertCircle className={css.errorIcon} aria-hidden />
                    )}
                  </div>
                  <ErrorMessage
                    name={name}
                    component="p"
                    id={errorId}
                    className={css.errorText}
                  />
                </div>
              );
            })}
          </div>

          <button type="submit" className={css.button} disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
