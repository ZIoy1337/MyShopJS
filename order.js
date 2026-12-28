const form = document.querySelector("#order-form");
const total = document.querySelector("#total");
const fields = form.elements;

// Правила проверки: функция и текст ошибки
const rules = {
  quantity: [v => Number.isInteger(Number(v)) && v >= 1 && v <= 10, "Від 1 до 10"],
  fullname: [v => /^[\p{L}’'-]+(\s+[\p{L}’'-]+)+$/u.test(v), "Введіть ім’я та прізвище"],
  phone: [v => /^\+380\d{9}$/.test(v), "Формат: +380XXXXXXXXX"],
  email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Некоректний email"],
  address: [v => v.length >= 5, "Вкажіть місто та відділення"],
};

function validate(name) {
  const input = fields[name];
  const [check, message] = rules[name];
  const ok = check(input.value.trim());
  input.classList.toggle("invalid", !ok);
  input.nextElementSibling.textContent = ok ? "" : message;
  return ok;
}

function updateTotal() {
  total.textContent = Number(fields.product.value) * Number(fields.quantity.value);
}

form.addEventListener("input", event => {
  updateTotal();
  if (event.target.classList.contains("invalid")) {
    validate(event.target.name);
  }
});

form.addEventListener("submit", event => {
  event.preventDefault();

  // map проверяет все поля, чтобы показать все ошибки сразу
  const results = Object.keys(rules).map(validate);

  if (results.every(Boolean)) {
    alert("Замовлення прийнято!");
    console.log(Object.fromEntries(new FormData(form)));
    form.reset();
    updateTotal();
  } else {
    alert("Замовлення не прийнято: перевірте поля");
  }
});

updateTotal();
