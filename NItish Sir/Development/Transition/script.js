let playbtn = document.getElementsByClassName("play")[0];
let reversebtn = document.getElementsByClassName("reverse")[0];
let box = document.getElementsByClassName("box")[0];



playbtn.addEventListener("click", function () {
    box.classList.add("translate");
});
reversebtn.addEventListener("click", function () {
    box.classList.remove("translate");
});


