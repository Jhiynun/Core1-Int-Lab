const keys = ["a", "s", "d", "f", "g", "h", "j", "k"];
const notes = [262, 294, 330, 349, 392, 440, 494, 523];
const tiles = document.querySelectorAll(".tile");
const audio = new AudioContext();

// play a note
function play(i) {
  audio.resume();
  const sound = audio.createOscillator();
  sound.frequency.value = notes[i];
  sound.connect(audio.destination);
  sound.start();
  sound.stop(audio.currentTime + 0.3);
}

// click a tile
for (let i = 0; i < tiles.length; i++) {
  tiles[i].addEventListener("click", function () {
    play(i);
  });
}

// press a key
document.addEventListener("keydown", function (event) {
  for (let i = 0; i < keys.length; i++) {
    if (event.key === keys[i]) {
      play(i);
    }
  }
});
