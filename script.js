const form = document.getElementById("form");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // чтобы страница не перезагружалась

    const petName = document.getElementById("petName").value.trim();
    const petAge = document.getElementById("petAge").value;
    const owner = document.getElementById("owner").value.trim();
    const illness = document.getElementById("illness").value.trim();
    const phone = document.getElementById("phone").value.trim();

    // проверка данных
    if (petName === "" || petAge === "" || owner === "" || illness === "" || phone === "") {
        message.textContent = "Заполните все поля!";
    } else if (petAge < 0 || petAge > 50) {
        message.textContent = "Возраст питомца должен быть от 0 до 50!";
    } else if (!/^\d{11}$/.test(phone)) {
        message.textContent = "Телефон должен состоять из 11 цифр!";
    } else {
        message.textContent = "Питомец " + petName + " записан к врачу!";
    }
});
