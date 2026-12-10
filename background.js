let btn = document.querySelectorAll("button");
let body = document.getElementsByTagName("body")[0];
btn.forEach((button) => {
  button.addEventListener("click", (e) => {
    let value = e.target.innerText;
    body.style.background = value;
  });
});
