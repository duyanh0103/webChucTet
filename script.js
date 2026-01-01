const wishes = [
  {
    title: "🎉 Chúc Mừng Năm Mới 2026 🎉",
    message: "Chúc bạn năm mới sức khỏe dồi dào, vạn sự như ý và tài lộc đầy nhà! 🧧"
  },
  {
    title: "🌸 Xuân Bình An 🌸",
    message: "Năm 2026 chúc bạn và gia đình luôn bình an, hạnh phúc và an khang."
  },
  {
    title: "🚆 Chuyến Tàu Thành Công 🚆",
    message: "Chuyến tàu 2026 đã đến, chúc bạn chinh phục mọi mục tiêu phía trước!"
  }
];

const progressFill = document.getElementById("progressFill");
const train = document.getElementById("train");
const messageBox = document.getElementById("messageBox");
const titleEl = document.getElementById("title");
const messageEl = document.getElementById("message");
const replayBtn = document.getElementById("replayBtn");
const music = document.getElementById("tetMusic");

function startAnimation() {
  progressFill.style.transition = "none";
  train.style.transition = "none";
  progressFill.style.width = "0";
  train.style.left = "0";
  messageBox.classList.remove("show");
  replayBtn.style.display = "none";

  setTimeout(() => {
    progressFill.style.transition = "width 10s linear";
    train.style.transition = "left 10s linear";
    progressFill.style.width = "100%";
    train.style.left = "calc(100% - 32px)";
  }, 50);

  setTimeout(() => {
    const wish = wishes[Math.floor(Math.random() * wishes.length)];
    titleEl.textContent = wish.title;
    messageEl.textContent = wish.message;
    messageBox.classList.add("show");
    music.play().catch(() => {
        // Autoplay might be blocked; handle if necessary    
    });
    replayBtn.style.display = "inline-block";
  }, 10000);
}

replayBtn.addEventListener("click", startAnimation);
startAnimation();
