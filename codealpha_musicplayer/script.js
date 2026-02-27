const songs = [
    { title: "Song One", file: "songs/song1.mp3", cover: "cover/cover1.jpg" },
    { title: "Faded", file: "songs/faded.mp3", cover: "cover/cover2.jpg" },
    { title: "Believer", file: "songs/believer.mp3", cover: "cover/believer.jpg" }
];

let currentSong = 0;
let isShuffle = false;
let isRepeat = false;

let audio = new Audio();
audio.volume = 1;

/* Elements */
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const title = document.getElementById("title");
const cover = document.getElementById("cover");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const playlist = document.getElementById("playlist");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

/* ✅ Load Song */
function loadSong(index) {
    audio.src = songs[index].file;
    audio.load();

    title.textContent = songs[index].title;
    cover.src = songs[index].cover;

    progress.value = 0;
}

loadSong(currentSong);

/* ✅ Play / Pause */
playBtn.onclick = () => {
    if (audio.paused) {
        audio.play()
            .then(() => playBtn.textContent = "⏸")
            .catch(err => console.log("PLAY ERROR:", err));
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
};

/* ✅ Next Song */
nextBtn.onclick = playNext;

function playNext() {
    if (isShuffle) {
        currentSong = Math.floor(Math.random() * songs.length);
    } else {
        currentSong = (currentSong + 1) % songs.length;
    }

    loadSong(currentSong);

    audio.play()
        .then(() => playBtn.textContent = "⏸")
        .catch(err => console.log(err));
}

/* ✅ Previous Song */
prevBtn.onclick = () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;

    loadSong(currentSong);

    audio.play()
        .then(() => playBtn.textContent = "⏸")
        .catch(err => console.log(err));
};

/* ✅ Progress Bar */
audio.ontimeupdate = () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }

    current.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);
};

/* Seek */
progress.oninput = () => {
    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
};

/* ✅ Volume Control */
volume.oninput = () => {
    audio.volume = volume.value;
};

/* ✅ Format Time */
function formatTime(time) {
    if (!time) return "0:00";

    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}

/* ✅ Playlist */
playlist.innerHTML = "";

songs.forEach((song, index) => {
    let div = document.createElement("div");
    div.textContent = song.title;

    div.onclick = () => {
        currentSong = index;
        loadSong(currentSong);

        audio.play()
            .then(() => playBtn.textContent = "⏸")
            .catch(err => console.log(err));
    };

    playlist.appendChild(div);
});

/* ✅ Shuffle */
shuffleBtn.onclick = () => {
    isShuffle = !isShuffle;
    shuffleBtn.style.opacity = isShuffle ? "1" : "0.5";
};

/* ✅ Repeat */
repeatBtn.onclick = () => {
    isRepeat = !isRepeat;
    repeatBtn.style.opacity = isRepeat ? "1" : "0.5";
};

/* ✅ Auto Next */
audio.onended = () => {
    if (isRepeat) {
        audio.play();
    } else {
        playNext();
    }
};
document.addEventListener("keydown", (e) => {

    switch (e.code) {

        case "Space":
            e.preventDefault();   // 🔥 page scroll stop
            playBtn.click();
            break;

        case "ArrowRight":
            playNext();
            break;

        case "ArrowLeft":
            prevBtn.click();
            break;

        case "ArrowUp":
            audio.volume = Math.min(audio.volume + 0.1, 1);
            volume.value = audio.volume;
            break;

        case "ArrowDown":
            audio.volume = Math.max(audio.volume - 0.1, 0);
            volume.value = audio.volume;
            break;
    }
});
  