// Базовый класс
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getDetails() {
    return "Товар";
  }

  render() {
    return `
      <article>
        <div class="photo">Фото</div>
        <h3>${this.name}</h3>
        <p>${this.getDetails()}</p>
        <p>${this.price} грн</p>
        <button>У кошик</button>
      </article>`;
  }
}

// Наследование
class Clothing extends Product {
  constructor(name, price, size) {
    super(name, price);
    this.size = size;
  }

  // Переопределение метода
  getDetails() {
    return `Розмір: ${this.size}`;
  }
}

class Accessory extends Product {
  constructor(name, price, material) {
    super(name, price);
    this.material = material;
  }

  getDetails() {
    return `Матеріал: ${this.material}`;
  }
}

const products = [
  new Clothing("Худі базове", 1200, "S–XL"),
  new Clothing("Куртка зимова", 3400, "M–XXL"),
  new Accessory("Шапка в’язана", 450, "акрил"),
  new Clothing("Светр вовняний", 1650, "S–L"),
];

const container = document.querySelector(".products");
container.innerHTML = products.map(p => p.render()).join("");

let count = 0;
container.addEventListener("click", event => {
  if (event.target.tagName === "BUTTON") {
    count++;
    document.querySelector("#cart-count").textContent = count;
  }
});
