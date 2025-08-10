const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const title = document.getElementById("title");

const songs = [
  { name: "song1.mp3", title: "Song One" },
  { name: "song2.mp3", title: "Song Two" },
  { name: "song3.mp3", title: "Song Three" }
];

let songIndex = 0;

// Load song
function loadSong(song) {
  audio.src = `${song.name}`;
  title.textContent = song.title;
}

loadSong(songs[songIndex]);

// Play/pause
let isPlaying = false;
playBtn.addEventListener("click", () => {
    console.log("HII")
  if (isPlaying) {
    audio.pause();
    playBtn.textContent = "▶️";
  } else {
    audio.play();
    playBtn.textContent = "⏸️";
  }
  isPlaying = !isPlaying;
});

// Next/Prev
nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
});

// Progress bar update
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

// Seek
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume control
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});
