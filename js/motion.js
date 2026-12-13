/* ГОСТРУКТОР · motion — заставка, магнитный прилёт и плавное появление интерфейса. */
(function () {
  const body = document.body;
  const launch = document.getElementById("launch");
  const orbit = launch && launch.querySelector(".launch-orbit");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealed = false;

  function reveal() {
    if (revealed || !body) return;
    revealed = true;
    body.classList.remove("booting");
    body.classList.add("ready");
    if (launch) {
      launch.classList.add("out");
      setTimeout(() => launch.remove(), reduce ? 0 : 1000);
    }
  }

  /* Лёгкий «магнитный» отклик на движение указателя во время заставки. */
  if (launch && orbit && !reduce) {
    launch.addEventListener("pointermove", e => {
      const x = (e.clientX / innerWidth - .5) * 14;
      const y = (e.clientY / innerHeight - .5) * 14;
      orbit.style.setProperty("--px", x.toFixed(2) + "px");
      orbit.style.setProperty("--py", y.toFixed(2) + "px");
    }, { passive: true });
    launch.addEventListener("pointerleave", () => {
      orbit.style.setProperty("--px", "0px");
      orbit.style.setProperty("--py", "0px");
    });
  }

  const delay = reduce ? 0 : 1750;
  if (document.readyState === "complete") setTimeout(reveal, delay);
  else addEventListener("load", () => setTimeout(reveal, delay), { once: true });
  /* Если страница долго грузит ресурсы, интерфейс всё равно должен появиться. */
  setTimeout(reveal, reduce ? 200 : 4200);

  /* Состояние кнопки списка документов — без всплывающих подсказок. */
  const sideBtn = document.getElementById("btnSide");
  const app = document.getElementById("app");
  if (sideBtn && app) {
    const sync = () => sideBtn.setAttribute("aria-expanded", String(!app.classList.contains("no-side") || app.classList.contains("side-open")));
    sideBtn.addEventListener("click", () => setTimeout(sync, 30));
    sync();
  }
})();
