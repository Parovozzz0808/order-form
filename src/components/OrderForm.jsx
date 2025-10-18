import emailjs from 'emailjs-com';

// Styles
import styles from './OrderForm.module.css';

// Hooks
import { useState, useEffect } from 'react';

const products = [
  {
    id: 1,
    name: 'Увлажняющий крем для лица',
    desc: 'Для сухой кожи, 50 мл',
    price: 1200,
  },
  {
    id: 2,
    name: 'Сыворотка с витамином C',
    desc: 'Антиоксидантная, 30 мл',
    price: 1800,
  },
  { id: 3, 
    name: 'Маска для волос', 
    desc: 'Питательная, 200 мл', 
    price: 900 
  },
  {
    id: 4,
    name: 'Гель для умывания',
    desc: 'Для чувствительной кожи, 150 мл',
    price: 700,
  },
  {
    id: 5,
    name: 'Тональный крем',
    desc: 'Матующий, SPF 30, 30 мл',
    price: 1500,
  },
  {
    id: 6,
    name: 'Бальзам для губ',
    desc: 'Увлажняющий с SPF, 4 г',
    price: 400,
  },
  {
    id: 7,
    name: 'Шампунь для окрашенных волос',
    desc: 'Защитный, 250 мл',
    price: 800,
  },
  { id: 8, 
    name: 'Крем для рук', 
    desc: 'Питательный, 75 мл', 
    price: 500 
  },
  {
    id: 9,
    name: 'Скраб для тела',
    desc: 'С натуральными частицами, 200 г',
    price: 1100,
  },
];

export function OrderForm() {
  const [quantities, setQuantities] = useState(products.map(() => 0));
  const [totalItems, setTotalItems] = useState(0);
  const [delivery, setDelivery] = useState(0);
  const [total, setTotal] = useState(0);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({ phone: '', email: '' });

  useEffect(() => {
    const itemsSum = products.reduce((sum, prod, i) => sum + prod.price * quantities[i], 0)
    setTotalItems(itemsSum);

    let del = 0;
    if (itemsSum > 30000) {
      del = 0;
    } else if (itemsSum >= 10000 && itemsSum <= 30000) {
      del = 3000;
    } else if (itemsSum > 0 && itemsSum < 10000) {
      del = 5000;
    }
    setDelivery(del);
    setTotal(itemsSum + del);
  }, [quantities]);

  const handleQuantityChange = (i, val) => {
    const newQuantities = [...quantities];
    newQuantities[i] = Math.max(0, parseInt(val) || 0);
    setQuantities(newQuantities);
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { phone: '', email: '' };

    // Валидация телефона (российский формат: +7 или 8 + 10 цифр)
    const phoneDigits = phone.replace(/\D/g, '');
    if (!/^(\+7|8)?\d{10}$/.test(phone) || phoneDigits.length !== 11) {
      newErrors.phone = 'Неверный формат: +7XXXXXXXXXX или 8XXXXXXXXXX';
      valid = false;
    }

    // Валидация email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Неверный формат email';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if(!validateForm()) return;

    const orderDetails = products
      .map((prod, i) => quantities[i] > 0 ? `${prod.name} (${prod.desc}): ${quantities[i]} шт, итог: ${prod.price * quantities[i]} руб` : '')
      .filter(Boolean)
      .join('\n');

    // Замените на реальные ID из EmailJS
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
      phone,
      email,
      order: orderDetails,
      totalItems,
      delivery,
      total,
    }, 'YOUR_USER_ID')
      .then(() => {
        alert('Заявка отправлена успешно!');
        // Очистка формы опционально
        setQuantities(products.map(() => 0));
        setPhone('');
        setEmail('');
        setErrors({ phone: '', email: '' });
      })
      .catch((error) => {
        console.error(error);
        alert('Ошибка отправки: ' + (error.text || error.message));
      });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.header}>Форма заявки на косметику</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Продукт</th>
            <th>Описание</th>
            <th>Цена (руб)</th>
            <th>Количество</th>
            <th>Итог (руб)</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod, i) => (
            <tr key={prod.id}>
              <td>{prod.name}</td>
              <td>{prod.desc}</td>
              <td>{prod.price}</td>
              <td>
                <input
                  type='number'
                  className={styles.input}
                  value={quantities[i]}
                  onChange={(e) => handleQuantityChange(i, e.target.value)}
                  min='0'
                />
              </td>
              <td>{prod.price * quantities[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.summary}>
        <p>Сумма товаров: {totalItems} руб</p>
        <p>Доставка: {delivery} руб</p>
        <p>Итого: {total} руб</p>
      </div>
      <div className={styles.form}>
        <label htmlFor='phone'>Телефон:</label>
        <input
          id='phone'
          className={styles.input}
          onChange={(e) => setPhone(e.target.value)}
          type='tel'
          placeholder='+7XXXXXXXXXX'
          value={phone}
          required
        />
        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
      </div>
      <div className={styles.form}>
        <label htmlFor='email'>Email:</label>
        <input
          id='email'
          className={styles.input}
          onChange={(e) => setEmail(e.target.value)}
          type='email'
          placeholder='example@email.com'
          value={email}
          required
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>
      <button type='submit' onClick={sendEmail} className={styles.button}>Отправить заявку</button>
    </div>
  );
};