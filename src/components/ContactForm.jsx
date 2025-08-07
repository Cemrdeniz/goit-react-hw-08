import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../redux/contacts/operations';
import { selectContacts } from '../redux/contacts/selectors';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const ContactSchema = Yup.object().shape({
  name: Yup.string().required('İsim gerekli'),
  number: Yup.string()
    .matches(
      /^[0-9\s\-+()]+$/,
      'Geçerli bir telefon numarası giriniz'
    )
    .required('Telefon numarası gerekli'),
});

export default function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleSubmit = (values, { resetForm }) => {
    // Aynı isimli kişi var mı kontrol et
    const duplicate = contacts.find(
      contact => contact.name.toLowerCase() === values.name.toLowerCase()
    );
    if (duplicate) {
      alert(`${values.name} zaten rehberde kayıtlı!`);
      return;
    }

    dispatch(addContact(values));
    resetForm();
  };

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={ContactSchema}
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
            Telefon Numarası
            <Field name="number" type="tel" />
            <ErrorMessage name="number" component="div" />
          </label>
          <button type="submit">Ekle</button>
        </Form>
      )}
    </Formik>
  );
}
