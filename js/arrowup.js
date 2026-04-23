window.addEventListener('scroll', function() {
    var scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    var buttonUp = document.getElementById("buttonup");

    if (scrollPosition >= window.innerHeight) {
        buttonUp.style.opacity = "1";
    } else {
        buttonUp.style.opacity = "0";
    }
});

document.getElementById("buttonup").addEventListener('click', function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
});