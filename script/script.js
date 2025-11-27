function hbmopbtn() {
    var navbar = document.getElementById('navbar');
    var fundo = document.getElementById('fundo');
    var nav = document.getElementById('nav');
    
    navbar.classList.toggle('open');
    fundo.style.display = 'flex';
    nav.style.zIndex = 1000;

}

function hbmclbtn() {
    var navbar = document.getElementById('navbar');
    var fundo = document.getElementById('fundo');
    navbar.classList.toggle('open');
    fundo.style.display = 'none';
}