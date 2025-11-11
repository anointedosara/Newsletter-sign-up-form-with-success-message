const form = document.getElementById("form");
const error = document.getElementById("email-error");
const email = document.getElementById("email");
const modalEmail = document.getElementById("modal-email");
const modalBtn = document.getElementById("modal-btn");
const inner = document.querySelector(".inner-wrapper");
const modal = document.querySelector(".modal");

modal.classList.add('hidden')
form.addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  data.email.includes("@" && ".com")
    ? `${
        ((error.textContent = ""),
        email.classList.remove("border"),
        (email.value = ""), modalEmail.textContent = data.email),
        inner.classList.add('hidden'),
        modal.classList.remove('hidden'),
        modal.classList.add('flex')
      }`
    : `${
        ((error.textContent = "Valid email required"),
        email.classList.add("border"))
      }`;
});
modalBtn.addEventListener("click", () => {
 inner.classList.remove('hidden')
 modal.classList.add('hidden')
 modal.classList.remove('flex')
});
