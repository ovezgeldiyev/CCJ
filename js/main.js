// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
};
// menu end

// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// tab start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
        currentBtn.parentElement.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
        item.parentElement.classList.remove("active");
      });
      tabItems.forEach(function (item) {
        item.classList.remove("active");
        item.parentElement.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
      currentBtn.parentElement.classList.add("active");
    }
  });
}
// tab end
// video start
const playBtn = document.getElementById("videoPlay");
if (playBtn) {
  const banner = document.getElementById("banner");
  const video = document.getElementById("video");
  const btnText = playBtn.querySelector("span");

  playBtn.addEventListener("click", function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
      btnText.innerHTML = "Pause Video";
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
      btnText.innerHTML = "Play Video";
    }
  });

  video.onclick = function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
      btnText.innerHTML = "Pause Video";
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
      btnText.innerHTML = "Play Video";
    }
  };
}
// video end
