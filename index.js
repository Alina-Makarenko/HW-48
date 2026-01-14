const bodyEl = document.querySelector("body");
const redEl = document.querySelector('[value="red"]');
const whiteEl = document.querySelector('[value="white"]');
const greenEl = document.querySelector('[value="green"]');
function changeColor(color) {
  bodyEl.classList.remove("red", "white", "green");
  bodyEl.classList.add(color);
}
if (redEl) {
  redEl.addEventListener("click", (event) => changeColor("red"));
}
if (whiteEl) {
  whiteEl.addEventListener("click", (event) => changeColor("white"));
}
if (greenEl) {
  greenEl.addEventListener("click", (event) => changeColor("green"));
}
//

// 2.Напиши скрипт який, при наборі тексту в інпут input#name-input (подія input), підставляє його поточне значення в span#name-output. якщо інпут порожній, в спані повинен відображатися рядок 'незнайомець'.

const inputEl = document.querySelector("#name-input");
const spanEl = document.querySelector("#name-output");
inputEl.addEventListener("input", (event) => {
  if (inputEl.value === "") {
    spanEl.textContent = "незнайомець";
  } else {
    spanEl.textContent = inputEl.value;
  }
});
// Напиши скрипт, який би при втраті фокуса на інпут, перевіряв його вміст на правильну кількість символів.
// Скільки символів має бути в інпут, вказується в його атрибуті data-length.
// Якщо введена відповідна кількість, то border інпут стає зеленим,   якщо неправильне - червоним.
// Для додавання стилів, використовуй CSS-класи valid і invalid.
const inputEl2 = document.querySelector("#validation-input");
function changeBorder(border) {
    inputEl2.classList.remove(
      "validation-input",
      "validation-input-valid",
      "validation-input-invalid"
    );
    inputEl2.classList.add(border);
  }
inputEl2.addEventListener("focus", (event) => {
  
  if (inputEl2.value.length === 6){
    changeBorder("validation-input-valid")
  }else{
    changeBorder("validation-input-invalid")
  }
});


//   3. Напиши скрипт, який реагує на зміну значення input#font-size-control (подія input) і змінює інлайн-стиль span#text оновлюючи властивість font-size. В результаті при перетягуванні повзунка змінюватиметься розмір тексту.
const spanEl3 = document.querySelector("#text");
const inputEl3 = document.querySelector("#font-size-control")
inputEl3.addEventListener("input", (event) =>{
    console.log(inputEl3.value);
    spanEl3.style.fontSize = inputEl3.value + "px"
})