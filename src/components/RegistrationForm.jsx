import React from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../redux/auth/operations';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required('İsim gerekli'),
  email: Yup.string().email('Geçersiz email').required('Email gerekli'),
  password: Yup.string().min(6, 'Şifre en az 6 karakter olmalı').required('Şifre gerekli'),
});

export default function RegistrationForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, { resetForm }) => {
    dispatch(register(values));
    resetForm();
  };

  return (
    <Formik
      initialValues={{ name: '', email: '', password: '' }}
      validationSchema={RegisterSchema}
      onSubmit={handleSubmit}
    >
      {() => (
        <Form>
          <label>
            İsim
            <Field name="name" type="text" />
            <ErrorMessage name="name" component="div" />
          </label>
          <label>
            Email
            <Field name="email" type="email" />
            <ErrorMessage name="email" component="div" />
          </label>
          <label>
            Şifre
            <Field name="password" type="password" />
            <ErrorMessage name="password" component="div" />
          </label>
          <button type="submit">Kayıt Ol</button>
        </Form>
      )}
    </Formik>
  );
}
