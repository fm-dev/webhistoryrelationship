let gambar1 = document.getElementById("1");
let gambar2 = document.getElementById("2");
let gambar3 = document.getElementById("3");
let gambar4 = document.getElementById("4");
let gambar5 = document.getElementById("5");
let gambar6 = document.getElementById("test");
window.addEventListener('scroll', () => {
    let value = window.scrollY;
    gambar3.style.top = value * -1.5 +'px';
    gambar3.style.left = value * -1.5 +'px';
    gambar5.style.left = value * -1.5 +'px';
    gambar1.style.top = value * -1.5 +'px';
    gambar6.style.bottom = value * -1.5 +'px';
});