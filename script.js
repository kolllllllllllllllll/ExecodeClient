document.getElementById('buyBtn')?.addEventListener('click', () => {
    window.open('https://www.liqpay.ua/ru/', '_blank');
});

document.getElementById('loginForm')?.addEventListener('submit', e => {
    e.preventDefault();
    alert('Вход выполнен!');
});

document.getElementById('registerForm')?.addEventListener('submit', e => {
    e.preventDefault();
    alert('Регистрация выполнена!');
});