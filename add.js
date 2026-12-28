const form = document.querySelector("#product-form");
const nameInput = document.querySelector("#name");
const priceInput = document.querySelector("#price");
const list = document.querySelector("#list");

// Читаем список из localStorage
let products = JSON.parse(localStorage.getItem("products")) || [];

// Дописываем товар в конец списка на странице
function showProduct(product) {
  const li = document.createElement("li");
  li.textContent = `${product.name}: ${product.price} грн`;
  list.append(li);
}

// Показываем список при входе на страницу
products.forEach(showProduct);

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const price = Number(priceInput.value.trim().replace(",", "."));

  if (!name || !(price > 0)) {
    alert("Введіть назву та коректну ціну");
    return;
  }

  const product = { name, price };
  products.push(product);
  localStorage.setItem("products", JSON.stringify(products));
  showProduct(product);
  form.reset();
});
