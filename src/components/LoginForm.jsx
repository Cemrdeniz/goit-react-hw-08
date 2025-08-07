import React from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../redux/auth/operations';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Geçersiz email').required('Email gerekli'),
  password: Yup.string().required('Şifre gerekli'),
});

export default function LoginForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, { resetForm }) => {
    dispatch(login(values));
    resetForm();
  };

  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={LoginSchema}
      onSubmit={handleSubmit}
    >
      {() => (
        <Form>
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
          <button type="submit">Giriş Yap</button>
        </Form>
      )}
    </Formik>
  );
}
