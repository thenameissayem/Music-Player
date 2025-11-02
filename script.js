var arr = [
  { songName: "Akhiyaan gulaab", url: "./Songs/Akhiyan Gulab_320(PagalWorld.com.cm).mp3", image: "./images/AG.jpg" },
  { songName: "Khushiyan bator lo", url: "./Songs/Khushiyaan Bator Lo_320(PagalWorld.com.cm).mp3", image: "./images/KBL.jpg" },
  { songName: "Jale 2", url: "./Songs/Jale 2 (Sapna Choudhary)_320(PagalWorld.com.cm).mp3", image: "./images/J2.jpg" },
  { songName: "thank-god", url: "./Songs/Manike - Thank God.mp3", image: "./images/thank-god.jpg" },
];

var songs = document.querySelector("#all-songs");
var poster = document.querySelector(".left");
var play = document.querySelector(".play");
var backward = document.querySelector(".backward");
var forward = document.querySelector(".forward");
var audio = new Audio();
var selectedSongs = 0;

var progressBar = document.getElementById("progress-bar");
var currentTimeEl = document.getElementById("current-time");
var totalDurationEl = document.getElementById("total-duration");
var volumeBar = document.getElementById("volume-bar");
var volumeIcon = document.getElementById("volume-icon");

var flag = 0;


function getDurations(callback) {
  let count = 0;
  arr.forEach((song, idx) => {
    let tempAudio = new Audio(song.url);
    tempAudio.addEventListener("loadedmetadata", () => {
      arr[idx].duration = tempAudio.duration;
      count++;
      if (count === arr.length) callback();
    });
  });
}

function mainFunction() {
  var clutter = "";
  arr.forEach(function (elem, idx) {
    let durationText = elem.duration ? formatTime(elem.duration) : "0:00";
    clutter += `
      <div class="song-card" id="${idx}">
        <div class="part-1">
          <img src="${elem.image}" alt="">
          <h2>${elem.songName}</h2>
        </div>
        <h6>${durationText}</h6>
      </div>`;
  });
  songs.innerHTML = clutter;

  audio.src = arr[selectedSongs].url;
  poster.style.backgroundImage = `url(${arr[selectedSongs].image})`;
}
getDurations(mainFunction);


function formatTime(sec) {
  let minutes = Math.floor(sec / 60);
  let seconds = Math.floor(sec % 60);
  if (seconds < 10) seconds = "0" + seconds;
  return minutes + ":" + seconds;
}


play.addEventListener("click", function () {
  if (flag == 0) {
    play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
    audio.play();
    flag = 1;
  } else {
    play.innerHTML = `<i class="ri-play-mini-fill"></i>`;
    audio.pause();
    flag = 0;
  }
});

songs.addEventListener("click", function (dets) {
  if (dets.target.closest(".song-card")) {
    selectedSongs = dets.target.closest(".song-card").id;
    play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
    flag = 1;
    mainFunction();
    audio.play();
  }
});


forward.addEventListener("click", function () {
  if (selectedSongs < arr.length - 1) {
    selectedSongs++;
    mainFunction();
    audio.play();
  }
});
backward.addEventListener("click", function () {
  if (selectedSongs > 0) {
    selectedSongs--;
    mainFunction();
    audio.play();
  }
});


audio.addEventListener("timeupdate", function () {
  if (!isNaN(audio.duration)) {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    totalDurationEl.textContent = formatTime(audio.duration);
  }
});
progressBar.addEventListener("input", function () {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});


volumeBar.style.display = "none";
volumeIcon.addEventListener("click", function () {
  if (volumeBar.style.display === "none") {
    volumeBar.style.display = "inline-block"; // now inline horizontal
  } else {
    volumeBar.style.display = "none";
  }
});

volumeBar.addEventListener("input", function () {
  audio.volume = volumeBar.value;
  updateVolumeIcon();
});

function updateVolumeIcon() {
  if (audio.volume === 0) {
    volumeIcon.className = "ri-volume-mute-fill";
  } else if (audio.volume < 0.5) {
    volumeIcon.className = "ri-volume-down-fill";
  } else {
    volumeIcon.className = "ri-volume-up-fill";
  }
}

const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggleBtn.textContent = document.body.classList.contains("light-mode")
    ? "Dark Mode"
    : "Light Mode";
});
