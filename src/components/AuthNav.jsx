import React from 'react';
import { NavLink } from 'react-router-dom';

export default function AuthNav() {
  return (
    <nav>
      <NavLink to="/register">Kayıt Ol</NavLink>
      <NavLink to="/login">Giriş Yap</NavLink>
    </nav>
  );
}
