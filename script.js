const form = document.getElementById("form");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // чтобы страница не перезагружалась

    const petName = document.getElementById("petName").value;
    message.textContent = "Питомец " + petName + " записан к врачу!";
});
