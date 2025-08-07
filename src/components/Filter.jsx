import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/filters/slice';
import { selectFilter } from '../redux/filters/selectors';

export default function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

  const handleChange = e => {
    dispatch(setFilter(e.target.value));
  };

  return (
    <label>
      Kişi Ara
      <input
        type="text"
        value={filter}
        onChange={handleChange}
        placeholder="İsim veya telefon numarası ile ara"
      />
    </label>
  );
}
