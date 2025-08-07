import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser } from '../redux/auth/selectors';
import { logout } from '../redux/auth/operations';

export default function UserMenu() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  return (
    <div>
      <p>Merhaba, {user.name}</p>
      <button onClick={() => dispatch(logout())}>Çıkış Yap</button>
    </div>
  );
}
