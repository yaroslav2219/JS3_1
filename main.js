document.addEventListener("DOMContentLoaded", () => {

  const player = {
    name: "Pikachu",
    hp: 100,
    maxHp: 100,
    bar: document.querySelector("#progressbar-character"),
    text: document.querySelector("#health-character"),
    sprite: document.querySelector(".character .sprite"),

    update() {
      const percent = (this.hp / this.maxHp) * 100;
      this.bar.style.width = percent + "%";
      this.text.textContent = `${this.hp} / ${this.maxHp}`;
      this.bar.classList.remove("low", "critical");
      if (percent <= 25) this.bar.classList.add("critical");
      else if (percent <= 50) this.bar.classList.add("low");
    },

    takeDamage(min, max) {
      const dmg = Math.floor(Math.random() * (max - min + 1)) + min;
      this.hp -= dmg;
      if (this.hp < 0) this.hp = 0;
      this.update();
    }
  };

  const enemy1 = {
    name: "Charmander",
    hp: 100,
    maxHp: 100,
    bar: document.querySelector("#enemy1 .health"),
    text: document.querySelector("#enemy1 .text"),
    sprite: document.querySelector("#enemy1 .sprite"),

    update() {
      const percent = (this.hp / this.maxHp) * 100;
      this.bar.style.width = percent + "%";
      this.text.textContent = `${this.hp} / ${this.maxHp}`;
      this.bar.classList.remove("low", "critical");
      if (percent <= 25) this.bar.classList.add("critical");
      else if (percent <= 50) this.bar.classList.add("low");
    },

    takeDamage(min, max) {
      const dmg = Math.floor(Math.random() * (max - min + 1)) + min;
      this.hp -= dmg;
      if (this.hp < 0) this.hp = 0;
      this.update();
    }
  };

  const enemy2 = {
    name: "Squirtle",
    hp: 100,
    maxHp: 100,
    bar: document.querySelector("#enemy2 .health"),
    text: document.querySelector("#enemy2 .text"),
    sprite: document.querySelector("#enemy2 .sprite"),

    update() {
      const percent = (this.hp / this.maxHp) * 100;
      this.bar.style.width = percent + "%";
      this.text.textContent = `${this.hp} / ${this.maxHp}`;
      this.bar.classList.remove("low", "critical");
      if (percent <= 25) this.bar.classList.add("critical");
      else if (percent <= 50) this.bar.classList.add("low");
    },

    takeDamage(min, max) {
      const dmg = Math.floor(Math.random() * (max - min + 1)) + min;
      this.hp -= dmg;
      if (this.hp < 0) this.hp = 0;
      this.update();
    }
  };

  player.update();
  enemy1.update();
  enemy2.update();

  const btnKick = document.querySelector("#btn-kick");
  const btnSpecial = document.createElement("button");
  btnSpecial.className = "button";
  btnSpecial.textContent = "Special Attack";
  document.querySelector(".control").appendChild(btnSpecial);

  const btnRandom = document.createElement("button");
  btnRandom.className = "button";
  btnRandom.textContent = "Random Fight";
  document.querySelector(".control").appendChild(btnRandom);

  btnKick.addEventListener("click", () => {
    if (enemy1.hp > 0) enemy1.takeDamage(8, 18);
    if (enemy1.hp > 0) player.takeDamage(4, 12);
  });

  btnSpecial.addEventListener("click", () => {
    if (enemy2.hp > 0) enemy2.takeDamage(15, 30);
    if (enemy2.hp > 0) player.takeDamage(5, 15);
  });

  btnRandom.addEventListener("click", () => {
    [player, enemy1, enemy2].forEach(p => {
      const delta = Math.floor(Math.random() * 40) - 20;
      p.hp = Math.max(0, Math.min(p.maxHp, p.hp + delta));
      p.update();
    });
  });
});



