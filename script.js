const textareaEl = document.getElementById("textarea");
const totalCharacters = document.getElementById("total-characters");
const remainingCharacters = document.getElementById("remaining-characters");



function updateCounter() {
    totalCharacters.innerText = textareaEl.value.length;

    remainingCharacters.innerText = textareaEl.getAttribute("maxlength") - textareaEl.value.length;
}

textareaEl.addEventListener("keyup", () => {
    updateCounter();
})