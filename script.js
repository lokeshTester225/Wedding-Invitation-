
// ===================================
// PAGE NAVIGATION
// ===================================

let currentPage = 1;
const totalPages = 7;

function showPage(page) {

  currentPage = Math.max(1, Math.min(totalPages, page));

  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  document.getElementById("page" + currentPage)
    .classList.add("active");

  document.getElementById("pageNumber").textContent =
    currentPage + " / " + totalPages;

  document.getElementById("previousButton").style.visibility =
    currentPage === 1 ? "hidden" : "visible";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function nextPage(page) {
  showPage(page);
}

function previousPage() {
  if (currentPage > 1) {
    showPage(currentPage - 1);
  }
}

function restartInvitation() {
  showPage(1);
}


// // ===================================
// // BACKGROUND MUSIC
// // ===================================

// const music = document.getElementById("weddingMusic");
// const musicButton = document.getElementById("musicButton");

// async function toggleMusic() {

//   if (music.paused) {

//     try {
//       await music.play();
//       musicButton.textContent = "♫ Pause Music";
//     } catch (error) {
//       musicButton.textContent = "Music unavailable";
//       console.error("Music playback failed:", error);
//     }

//   } else {

//     music.pause();
//     musicButton.textContent = "♫ Play Music";

//   }
// }

// music.addEventListener("pause", () => {
//   musicButton.textContent = "♫ Play Music";
// });

// music.addEventListener("play", () => {
//   musicButton.textContent = "♫ Pause Music";
// });
// ===================================
// BACKGROUND MUSIC
// ===================================

const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");

// START INVITATION AND MUSIC
async function startInvitation() {

  nextPage(2);

  try {
    await music.play();
    musicButton.textContent = "♫ Pause Music";
  } catch (error) {
    musicButton.textContent = "♫ Play Music";
    console.log("Music could not start:", error);
  }

}

// PLAY / PAUSE MUSIC
async function toggleMusic() {

  if (music.paused) {

    try {
      await music.play();
      musicButton.textContent = "♫ Pause Music";
    } catch (error) {
      console.log("Music playback failed:", error);
    }

  } else {

    music.pause();
    musicButton.textContent = "♫ Play Music";

  }

}

// UPDATE BUTTON AUTOMATICALLY
music.addEventListener("play", () => {
  musicButton.textContent = "♫ Pause Music";
});

music.addEventListener("pause", () => {
  musicButton.textContent = "♫ Play Music";
});

// ===================================
// 3D ENVELOPE
// ===================================

function openEnvelope() {

  const envelope = document.getElementById("envelope");

  envelope.classList.add("open");

  document.getElementById("envelopeMessage").textContent =
    "A special invitation, from our hearts to yours ♥";

}


// ===================================
// PHOTO GALLERY - HTML PHOTOS ONLY
// ===================================

let photoIndex = 0;

function changePhoto(direction) {

  const photos = document.querySelectorAll(".gallery-photo");

  photos[photoIndex].classList.remove("active-photo");

  photoIndex =
    (photoIndex + direction + photos.length) % photos.length;

  photos[photoIndex].classList.add("active-photo");

  document.getElementById("photoCounter").textContent =
    (photoIndex + 1) + " / " + photos.length;

}


// ===================================
// WEDDING COUNTDOWN
// ===================================

// EDIT YOUR WEDDING DATE HERE

const weddingDate =
  new Date("2027-01-20T03:30:00+04:30").getTime();

function updateCountdown() {

  const now = Date.now();

  const difference = weddingDate - now;

  if (difference <= 0) {

    document.getElementById("days").textContent = "0";
    document.getElementById("hours").textContent = "0";
    document.getElementById("minutes").textContent = "0";
    document.getElementById("seconds").textContent = "0";

    return;
  }

  document.getElementById("days").textContent =
    Math.floor(difference / (1000 * 60 * 60 * 24));

  document.getElementById("hours").textContent =
    Math.floor((difference / (1000 * 60 * 60)) % 24);

  document.getElementById("minutes").textContent =
    Math.floor((difference / (1000 * 60)) % 60);

  document.getElementById("seconds").textContent =
    Math.floor((difference / 1000) % 60);

}

updateCountdown();

setInterval(updateCountdown, 1000);


// ===================================
// JANUARY 2027 CALENDAR
// ===================================

function createCalendar() {

  const calendar = document.getElementById("calendar");

  const days = [
    "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"
  ];

  days.forEach(day => {

    const span = document.createElement("span");

    span.textContent = day;

    calendar.appendChild(span);

  });

  for (let day = 1; day <= 31; day++) {

    const span = document.createElement("span");

    span.textContent = day;

    if (day === 20) {
      span.classList.add("wedding-day");
    }

    calendar.appendChild(span);

  }

}

createCalendar();


// ===================================
// INITIAL PAGE
// ===================================

showPage(1);
