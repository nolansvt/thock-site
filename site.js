// Shows one language (the address first, then the browser's), and presses the keycaps of the name. Plays no sound.
const languages = ["en", "fr"];

function chosenLanguage() {
  const asked = location.hash.slice(1);
  if (languages.includes(asked)) return asked;
  return navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}

function show(language) {
  document.documentElement.lang = language;
  document.documentElement.dataset.shown = language;
  for (const link of document.querySelectorAll(".languages a")) {
    if (link.lang === language) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  for (const video of document.querySelectorAll("video")) video.pause();
}

function press(event, isDown) {
  const key = event.key.toLowerCase();
  for (const cap of document.querySelectorAll(".keys kbd")) {
    if (cap.dataset.key === key) cap.classList.toggle("down", isDown);
  }
}

for (const link of document.querySelectorAll(".languages a")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    history.replaceState(null, "", link.hash);
    show(link.lang);
  });
}
addEventListener("hashchange", () => show(chosenLanguage()));
addEventListener("keydown", (event) => press(event, true));
addEventListener("keyup", (event) => press(event, false));
show(chosenLanguage());
