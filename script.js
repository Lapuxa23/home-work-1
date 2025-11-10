function changeBackground() {
    const color = prompt("Введите цвет (например: red, blue, green, yellow и т.д.):").trim().toLowerCase();

    const validColors = {
        red: "red", blue: "blue", green: "green", yellow: "yellow",
        black: "black", white: "white", purple: "purple", orange: "orange",
        pink: "pink", gray: "gray", cyan: "cyan", magenta: "magenta"
    };

    if (validColors[color]) {
        document.body.style.backgroundColor = color;
        document.querySelector("h1").innerText = `Фон изменён на ${color}`;
    } else {
        alert("Ошибка! Введите корректный цвет.");
    }
}

function controlTrafficLight() {
    const input = prompt("Введите цвет светофора: Красный, Желтый или Зеленый").trim().toLowerCase();

    const redLight = document.getElementById("red");
    const yellowLight = document.getElementById("yellow");
    const greenLight = document.getElementById("green");
    const status = document.getElementById("status");

    redLight.classList.remove("active-red");
    yellowLight.classList.remove("active-yellow");
    greenLight.classList.remove("active-green");
    status.textContent = "";

    if (input === "красный") {
        redLight.classList.add("active-red");
        status.textContent = "STOP";
        status.style.color = "red";
    } else if (input === "желтый") {
        yellowLight.classList.add("active-yellow");
        status.textContent = "WAIT";
        status.style.color = "orange";
    } else if (input === "зеленый") {
        greenLight.classList.add("active-green");
        status.textContent = "GO";
        status.style.color = "green";
    } else {
        alert("Ошибка! Введите: Красный, Желтый или Зеленый");
    }
}
