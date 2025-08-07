import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredContacts } from '../redux/contacts/selectors';
import { deleteContact } from '../redux/contacts/operations';

export default function ContactList() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectFilteredContacts);

  return (
    <ul>
      {contacts.map(({ id, name, number }) => (
        <li key={id}>
          {name}: {number}
          <button
            onClick={() => {
              if (window.confirm(`"${name}" silinsin mi?`)) {
                dispatch(deleteContact(id));
              }
            }}
          >
            Sil
          </button>
        </li>
      ))}
    </ul>
  );
}
