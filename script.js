// Image Carousel

let imgA = "/assets/Carousel/a.jpg";
let imgB = "/assets/Carousel/b.jpg";
let imgC = "/assets/Carousel/c.jpg";
let imgD = "/assets/Carousel/d.jpg";
let i = 0;
let k = 0;
let imgGroup = [imgA, imgB, imgC, imgD];

function imgCarousel() {
  if (i < 100) {
    i++;
    $(".photo-gallery .pro-bar").css({ transition: "0.1s", width: i + "%" });
    $(".photo-gallery img").attr({ src: imgGroup[k] });
  } else {
    i = 0;
    $(".photo-gallery .pro-bar").css({ transition: "0s", width: i + "%" });

    if (k < imgGroup.length - 1) {
      k++;
    } else {
      k = 0;
    }
    $(".photo-gallery img").attr({ src: imgGroup[k] });
  }
}
setInterval(imgCarousel, 50);


// Mobile Menu Toggle

let menuState = false;
  $('header .menu-icon').click(function () {

    // alert("clicked");

    if (menuState == false) {
      $('header .mobile-menu').show();
      menuState = true;
    } else {
      $('header .mobile-menu').hide();
      menuState = false;
    }
  })