import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    login: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) {
      errs.fullName = 'ФИО обязательно';
    } else if (!/^[А-Яа-яЁё\s]+$/.test(formData.fullName)) {
      errs.fullName = 'ФИО должно содержать только кириллицу и пробелы';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Телефон обязателен';
    } else if (!/^8\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      errs.phone = 'Телефон должен начинаться с 8 и содержать 11 цифр';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Неверный формат email';
    }

    if (!formData.login.trim()) {
      errs.login = 'Логин обязателен';
    }

    if (!formData.password.trim()) {
      errs.password = 'Пароль обязателен';
    } else if (formData.password.length < 6) {
      errs.password = 'Пароль должен быть не менее 6 символов';
    }

    return errs;
  };

  const handleChange = (e) => {
    let value = e.target.value;
    
    // Для телефона: оставляем только цифры и ограничиваем длину
    if (e.target.name === 'phone') {
      value = value.replace(/\D/g, ''); // Удаляем все не-цифры
      if (value.length > 11) value = value.substring(0, 11); // Ограничиваем 11 цифрами
    }
    
    setFormData({ 
      ...formData,
      [e.target.name]: value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    try {
      const dataToSend = {
        fullName: formData.fullName,
        phone: formData.phone.replace(/\D/g, ''),
        email: formData.email,
        login: formData.login,
        password: formData.password
      };

      console.log('Отправляю запрос на регистрацию:', dataToSend);
      
      const response = await axios.post('http://localhost:5000/register', dataToSend, {
        timeout: 10000 // 10 секунд таймаут
      });
      
      console.log('Ответ сервера:', response.data);
      alert('Пользователь зарегистрирован!');
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        login: '',
        password: ''
      });
      navigate('/login');
    } catch (error) {
      console.log('=== ОШИБКА НА ФРОНТЕНДЕ ===');
      console.log('Полная ошибка:', error);
      console.log('Response:', error.response);
      console.log('Request:', error.request);
      
      let msg = 'Ошибка регистрации!';
      
      if (error.response) {
        console.log('Статус ошибки:', error.response.status);
        console.log('Данные ошибки:', error.response.data);
        msg = error.response.data?.message || `Ошибка ${error.response.status}`;
      } else if (error.request) {
        console.log('Сервер не ответил');
        msg = 'Сервер не отвечает. Проверьте подключение.';
      } else {
        msg = 'Ошибка: ' + error.message;
      }
      
      setServerError(msg);
    }
  };

  return (
    <div className="register-container">
      <h2>Регистрация</h2>
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="fullName"
          placeholder="ФИО"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        {errors.fullName && <div className="error-text">{errors.fullName}</div>}

        <input
          type="tel"
          name="phone"
          placeholder="Телефон 89950740224"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        {errors.phone && <div className="error-text">{errors.phone}</div>}

        <input
          type="email"
          name="email"
          placeholder="Электронная почта"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors.email && <div className="error-text">{errors.email}</div>}

        <input
          type="text"
          name="login"
          placeholder="Логин"
          value={formData.login}
          onChange={handleChange}
          required
        />
        {errors.login && <div className="error-text">{errors.login}</div>}

        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {errors.password && <div className="error-text">{errors.password}</div>}

        {serverError && <div className="error-text">{serverError}</div>}

        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  );
};

export default Register;