// menu
function toggleMenu() {
  const nav = document.getElementById("navMenu");
  const overlay = document.getElementById("overlay");
  const icon = document.getElementById("menuIcon");

  nav.classList.toggle("active");
  overlay.classList.toggle("active");

  // Toggle icon between hamburger and nothing (mobile nav has its own close)
  if (nav.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
}

//
// hero slider
var swiperq = new Swiper(".mySwiper", {
  spaceBetween: 30,
  effect: "fade",
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
});
//
// info
var swiper_info = new Swiper(".mySwiperinfo", {
  slidesPerView: 3,
  spaceBetween: 20,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 5,
      spaceBetween: 10,
    },
    1024: {
      slidesPerView: 6,
      spaceBetween: 20,
    },
    2000: {
      slidesPerView: 7,
      spaceBetween: 20,
      loop: true,
    },
  },
});
// testimonial swiper
 var swiper_t = new Swiper(".mySwiperTestimonial", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
    // product detail slider

    // sec 01 carousel
var swiperP = new Swiper(".sec01_swiper_thumb", {
   spaceBetween: 10,
  slidesPerView: 4,
  freeMode: true,
  watchSlidesProgress: true,
  breakpoints: {
    300: {
      slidesPerView: 3,
      spaceBetween: 8,
          freeMode: false,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  }
});

var swiper2 = new Swiper(".sec01_swiper_carousel", {
  spaceBetween: 10,
  effect: "fade",
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  thumbs: {
    swiper: swiperP,
  },
});

// Move the thumbnail slider when a thumbnail is clicked
document.querySelectorAll(".sec01_swiper_thumb .swiper-slide").forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    swiperP.slideNext(); // Move the thumbnail slider to the next slide
  });
});

// add more or less cart
function increaseQty(btn) {
  const qtySpan = btn.parentElement.querySelector('.qty');
  let currentQty = parseInt(qtySpan.textContent);
  qtySpan.textContent = currentQty + 1;
}

function decreaseQty(btn) {
  const qtySpan = btn.parentElement.querySelector('.qty');
  let currentQty = parseInt(qtySpan.textContent);
  if (currentQty > 1) {
    qtySpan.textContent = currentQty - 1;
  }
}

function deleteItem(btn) {
  // Remove the entire product row or container
  const productRow = btn.closest('.product-row'); // Adjust selector based on your layout
  if (productRow) {
    productRow.remove();
  }
}

// update cart icon counter in header
function updateCartBadge() {
  const badge = document.querySelector(".cart-wrapper .badge");
  if (!badge) return;

  const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  const totalQuantity = cartItems.reduce((total, item) => total + (item.quantity || 0), 0);

  badge.textContent = totalQuantity;
  //badge.style.display = totalQuantity > 0 ? "inline-block" : "none"; // Hide if 0
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
// sign in
