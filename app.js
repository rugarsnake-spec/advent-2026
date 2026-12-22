// === НАСТРОЙКИ ===
const YANDEX_TOKEN = "y0__wgBEPCWnpsDGP6qVSDBvoarGjDP8-iwCCjWiehYeuq4rdWRv1zdKiYbAdg8";
const DISK_ROOT = "app:"; // "app:" если токен только для папки приложения, или "disk:/Адвент_2026" если полный доступ
const TEST_MODE = false;   // поменяйте на false перед запуском, чтобы дни открывались по датам

const DAYS_DATA = [
  {
    dayNum: 1,
    date: "2026-12-24",
    dateLabel: "24 декабря • Четверг",
    folderName: "День 1 (24 дек) - Самая длинная цепочка",
    title: "День 1. Самая длинная цепочка",
    desc: "На перемене всем классом составьте самую длинную цепочку любым креативным способом: выстройтесь в живую цепь из учеников, соедините шарфы, канцелярию, мишуру или склейте звенья из подручных материалов. Чем больше учеников класса участвует — тем выше балл!",
    report: "Фото или видео цепочки во всю длину с максимальным составом класса и указанием итогового метража. Сдать сегодня!"
  },
  {
    dayNum: 2,
    date: "2026-12-25",
    dateLabel: "25 декабря • Пятница",
    folderName: "День 2 (25 дек) - Письмо Деду Морозу",
    title: "День 2. Самое креативное письмо Деду Морозу",
    desc: "Придумайте и оформите максимально необычное послание Деду Морозу от всего класса: гигантский свиток, стенгазету-комикс, письмо в стихах или рэпе, слова из предметов или видеообращение. Приветствуется участие каждого ученика класса!",
    report: "Общее фото письма вместе со всеми авторами от класса (или видеоролик) + крупный план текста. Сдать сегодня!"
  },
  {
    dayNum: 3,
    date: "2026-12-26",
    dateLabel: "26 декабря • Суббота",
    folderName: "День 3 (26 дек) - Мастерская Деда Мороза",
    title: "День 3. Мастерская Деда Мороза",
    desc: "Выходной день — время творчества! Сделайте дома своими руками оригинальную ёлочную игрушку или украсьте новогоднее окно / праздничный уголок комнаты. Чем больше ребят из класса присоединится к акции, тем больше очков получит класс! В понедельник игрушки можно принести в школу для украшения общего пространства.",
    report: "Общий фотоколлаж из работ учеников класса (чем больше участников, тем выше балл) или серия фото ребят со своими поделками. Сдать сегодня!"
  },
  {
    dayNum: 4,
    date: "2026-12-27",
    dateLabel: "27 декабря • Воскресенье",
    folderName: "День 4 (27 дек) - Марафон добрых дел",
    title: "День 4. Марафон добрых дел по всему Антропово",
    desc: "Сделайте максимум полезных дел по всему Антропово вместе с одноклассниками и семьями: расчистите снег у домов пожилых жителей, повесьте кормушки для птиц, помогите по хозяйству или поздравьте жителей и работников поселковых служб. Оценивается массовость участия и количество добрых дел!",
    report: "Общий фото- или видеоотчет со всеми добрыми делами класса, количеством участников и числом выполненных дел. Сдать сегодня!"
  },
  {
    dayNum: 5,
    date: "2026-12-28",
    dateLabel: "28 декабря • Понедельник",
    folderName: "День 5 (28 дек) - Новогодний дресс-код",
    title: "День 5. Новогодний дресс-код",
    desc: "Договоритесь всем классом и придите в школу в едином праздничном стиле! Вы сами выбираете тематику: одинаковая цветовая гамма, свитера с оленями, новогодние колпаки, мишура, ободки или общий сказочный образ. Главное — стопроцентная массовость и единство всего класса!",
    report: "Общее фото всего класса, на котором виден выбранный стиль каждого ученика (доп. балл за участие классного руководителя). Сдать сегодня!"
  },
  {
    dayNum: 6,
    date: "2026-12-29",
    dateLabel: "29 декабря • Вторник",
    folderName: "День 6 (29 дек) - Кинохлопушка",
    title: "День 6. Кинохлопушка",
    desc: "Выберите знаковую сцену из известного новогоднего фильма («Один дома», «Карнавальная ночь», «Ирония судьбы», «Елки») или мультфильма («Простоквашино», «Ну, погоди!») и снимите ее короткую видеопародию до 20–30 секунд. Чем больше одноклассников задействовано в кадре и массовке — тем выше оценка!",
    report: "Вертикальный видеоролик с максимально широким составом класса в кадре. Сдать сегодня!"
  },
  {
    dayNum: 7,
    date: "2026-12-30",
    dateLabel: "30 декабря • Среда",
    folderName: "День 7 (30 дек) - Фигура года",
    title: "День 7. Фигура года",
    desc: "Всем составом класса выстройтесь в живую новогоднюю елку, число «2027» или силуэт символа наступающего года (Козы / Овцы). Снимайте сверху со второго этажа, на улице или в спортзале, дополнив образ мишурой и фонариками. Массовость — главный ключ к победе!",
    report: "Общее фото или короткое видео с верхнего ракурса с участием всего класса, где четко читается фигура. Сдать сегодня!"
  },
  {
    dayNum: 8,
    date: "2026-12-31",
    dateLabel: "31 декабря • Четверг",
    folderName: "День 8 (31 дек) - День массовых гуляний",
    title: "День 8. День массовых гуляний",
    desc: "Соберитесь как можно большим составом класса на свежем воздухе! Устройте совместное катание с горки на ватрушках или ледянках, игру в снежки, лепку снеговиков или просто веселую зимнюю прогулку. Чем больше учеников класса соберется вместе — тем выше балл!",
    report: "Общее фото всех собравшихся на горке/улице и короткое динамичное видео совместного катания или зимних забав. Сдать сегодня!"
  },
  {
    dayNum: 9,
    date: "2027-01-01",
    dateLabel: "1 января • Пятница",
    folderName: "День 9 (1 янв) - Первое утро 2027 года",
    title: "День 9. Первое утро 2027 года",
    desc: "Сделайте утреннее селфи или семейное фото первого дня нового года вне школы: на прогулке по Антропово, на лыжах, у домашней ёлки с первым завтраком или с домашним питомцем! Обязательный элемент — новогодний атрибут или табличка/жест «2027». Балл напрямую зависит от того, сколько ребят из класса пришлют фото!",
    report: "Единый фотоколлаж от класса (чем больше учеников поучаствовало — тем выше балл) или серия фото с коротким видеопоздравлением с Новым годом. Сдать сегодня!"
  }
];

let activeIndex = 0;
let selectedDay = null;

function getTodayStr() {
  const mskNow = new Date(Date.now() + 3 * 3600 * 1000);
  return mskNow.toISOString().slice(0, 10);
}

function getDayState(item) {
  if (TEST_MODE) return "today";
  const today = getTodayStr();
  if (today === item.date) return "today";
  if (today > item.date) return "past";
  return "future";
}

function showToast(text) {
  const el = document.getElementById("toastMsg");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

function initGarland() {
  const bar = document.getElementById("garlandBar");
  const colors = ["#ef4444", "#fde047", "#22c55e", "#38bdf8", "#f472b6"];
  for (let i = 0; i < 26; i++) {
    const b = document.createElement("div");
    b.className = "bulb";
    const c = colors[i % colors.length];
    b.style.background = c;
    b.style.boxShadow = `0 0 8px ${c}`;
    b.style.animationDelay = `${(i % 5) * 0.3}s`;
    bar.appendChild(b);
  }
}

function initSnow() {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const flakes = Array.from({ length: 70 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.8 + 1.2,
    s: Math.random() * 1.1 + 0.4,
    d: Math.random() * 0.6 - 0.3
  }));

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();
    for (const f of flakes) {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.s;
      f.x += f.d;
      if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
      if (f.x > w) f.x = 0;
      if (f.x < 0) f.x = w;
    }
    ctx.fill();
    requestAnimationFrame(draw);
  }
  draw();
}

function renderCarousel() {
  const track = document.getElementById("carouselTrack");
  const dots = document.getElementById("dotsBar");
  track.innerHTML = "";
  dots.innerHTML = "";

  DAYS_DATA.forEach((item, idx) => {
    const state = getDayState(item);
    const card = document.createElement("div");
    card.className = "day-card" + (state === "future" ? " locked" : state === "past" ? " past" : "");
    card.dataset.index = idx;

    const statusText =
      state === "future" ? `❄️ Откроется ${item.dateLabel.split("•")[0].trim()}` :
      state === "past" ? "⏰ Приём отчётов завершён" :
      "✉️ Нажмите, чтобы открыть конверт";

    card.innerHTML = `
      <div class="ornament-ball">
        <span class="ornament-num">${item.dayNum}</span>
        <span class="ornament-sub">день</span>
      </div>
      <div class="card-info">
        <div class="card-date">${item.dateLabel}</div>
        <div class="card-title">${state === "future" ? "Секретное задание #" + item.dayNum : item.title}</div>
        <div class="card-status">${statusText}</div>
      </div>
    `;

    card.addEventListener("click", () => {
      if (idx !== activeIndex) {
        scrollToCard(idx);
      } else {
        handleCardOpen(item, state);
      }
    });

    track.appendChild(card);

    const dot = document.createElement("div");
    dot.className = "dot";
    dot.addEventListener("click", () => scrollToCard(idx));
    dots.appendChild(dot);
  });

  track.addEventListener("scroll", updateActiveOnScroll);
  document.getElementById("prevBtn").onclick = () => scrollToCard(Math.max(0, activeIndex - 1));
  document.getElementById("nextBtn").onclick = () => scrollToCard(Math.min(DAYS_DATA.length - 1, activeIndex + 1));

  const todayIdx = DAYS_DATA.findIndex(d => getDayState(d) === "today");
  scrollToCard(todayIdx >= 0 ? todayIdx : 0, true);
}

function scrollToCard(idx, instant = false) {
  const track = document.getElementById("carouselTrack");
  const cards = track.querySelectorAll(".day-card");
  if (!cards[idx]) return;
  const target = cards[idx];
  const offset = target.offsetTop - (track.clientHeight / 2) + (target.clientHeight / 2);
  track.scrollTo({ top: offset, behavior: instant ? "auto" : "smooth" });
  activeIndex = idx;
  highlightCard(idx);
}

function updateActiveOnScroll() {
  const track = document.getElementById("carouselTrack");
  const cards = track.querySelectorAll(".day-card");
  const center = track.scrollTop + track.clientHeight / 2;
  let bestIdx = 0;
  let bestDist = Infinity;
  cards.forEach((c, idx) => {
    const cCenter = c.offsetTop + c.clientHeight / 2;
    const dist = Math.abs(center - cCenter);
    if (dist < bestDist) { bestDist = dist; bestIdx = idx; }
  });
  if (bestIdx !== activeIndex) {
    activeIndex = bestIdx;
    highlightCard(bestIdx);
  }
}

function highlightCard(idx) {
  document.querySelectorAll(".day-card").forEach((c, i) => c.classList.toggle("active", i === idx));
  document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === idx));
}

function handleCardOpen(item, state) {
  if (state === "future") {
    showToast(`🎁 Это задание откроется ${item.dateLabel.split("•")[0].trim()}!`);
    return;
  }
  selectedDay = item;
  document.getElementById("letterDateLabel").textContent = item.dateLabel;
  document.getElementById("letterTitle").textContent = item.title;
  document.getElementById("letterDesc").textContent = item.desc;
  document.getElementById("letterReport").textContent = item.report;

  const uploadSec = document.getElementById("uploadSection");
  const closedBanner = document.getElementById("closedDayBanner");
  if (state === "past") {
    uploadSec.style.display = "none";
    closedBanner.style.display = "block";
  } else {
    uploadSec.style.display = "block";
    closedBanner.style.display = "none";
  }

  document.getElementById("fileInput").value = "";
  document.getElementById("fileHint").textContent = "Файлы не выбраны";
  document.getElementById("progressWrap").style.display = "none";
  document.getElementById("submitReportBtn").disabled = false;

  const overlay = document.getElementById("envelopeOverlay");
  const scene = document.getElementById("envelopeScene");
  overlay.classList.add("visible");
  requestAnimationFrame(() => scene.classList.add("open"));
}

function closeEnvelope() {
  const overlay = document.getElementById("envelopeOverlay");
  const scene = document.getElementById("envelopeScene");
  scene.classList.remove("open");
  setTimeout(() => overlay.classList.remove("visible"), 450);
}

// === ФУНКЦИИ ПРЯМОЙ РАБОТЫ С ЯНДЕКС.ДИСКОМ ===

async function ensureYandexFolder(folderPath) {
  const base = "https://" + "cloud-api.yandex.net/v1/disk/resources?path=";
  const res = await fetch(base + encodeURIComponent(folderPath), {
    method: "PUT",
    headers: { "Authorization": `OAuth ${YANDEX_TOKEN}` }
  });
  if (!res.ok && res.status !== 409) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Не удалось создать папку (${res.status})`);
  }
}

async function getYandexUploadUrl(filePath) {
  const base = "https://" + "cloud-api.yandex.net/v1/disk/resources/upload?path=";
  const res = await fetch(base + encodeURIComponent(filePath) + "&overwrite=true", {
    method: "GET",
    headers: { "Authorization": `OAuth ${YANDEX_TOKEN}` }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.href) {
    throw new Error(data.message || `Яндекс.Диск не выдал ссылку (${res.status})`);
  }
  return data.href;
}

function uploadFileWithProgress(url, file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url, true);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve();
      else reject(new Error("Ошибка загрузки (" + xhr.status + ")"));
    };
    xhr.onerror = () => reject(new Error("Сбой сети при отправке файла"));
    xhr.send(file);
  });
}

async function handleReportSubmit() {
  if (!selectedDay) return;
  const className = document.getElementById("classSelect").value;
  const files = document.getElementById("fileInput").files;
  const comment = document.getElementById("commentInput").value.trim();

  if (!className) { showToast("Пожалуйста, выберите ваш класс!"); return; }
  if (!files || files.length === 0) { showToast("Прикрепите хотя бы одно фото или видео!"); return; }
  if (!YANDEX_TOKEN || YANDEX_TOKEN.includes("ВСТАВЬТЕ")) {
    showToast("Ошибка: не указан OAuth-токен Яндекс.Диска в app.js!");
    return;
  }

  const btn = document.getElementById("submitReportBtn");
  const pWrap = document.getElementById("progressWrap");
  const pFill = document.getElementById("progressFill");
  const pText = document.getElementById("progressText");

  btn.disabled = true;
  pWrap.style.display = "block";
  pFill.style.width = "0%";

  try {
    pText.textContent = "Подготовка папок ...";

    const safeDayFolder = selectedDay.folderName.replace(/[\\/:*?"<>|]/g, "-");
    const safeClassFolder = className.replace(/[\\/:*?"<>|]/g, "-");

    if (DISK_ROOT !== "app:") {
      await ensureYandexFolder(DISK_ROOT);
    }
    const dayPath = `${DISK_ROOT}/${safeDayFolder}`;
    const classPath = `${dayPath}/${safeClassFolder}`;
    await ensureYandexFolder(dayPath);
    await ensureYandexFolder(classPath);

    if (comment) {
      const timeTag = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }).replace(":", "-");
      const commentBlob = new Blob([`Класс: ${className}\nЗадание: ${selectedDay.title}\n\nКомментарий:\n${comment}`], { type: "text/plain;charset=utf-8" });
      const commentUrl = await getYandexUploadUrl(`${classPath}/Комментарий_${timeTag}.txt`);
      await uploadFileWithProgress(commentUrl, commentBlob);
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      pText.textContent = `Подготовка файла ${i + 1} из ${files.length}...`;

      const safeFileName = `${Date.now()}_${file.name.replace(/[\\/:*?"<>|]/g, "_")}`;
      const uploadUrl = await getYandexUploadUrl(`${classPath}/${safeFileName}`);

      await uploadFileWithProgress(uploadUrl, file, (pct) => {
        const totalPct = Math.round(((i + pct / 100) / files.length) * 100);
        pFill.style.width = totalPct + "%";
        pText.textContent = `Загрузка (${i + 1}/${files.length}): ${totalPct}%`;
      });
    }

    pFill.style.width = "100%";
    pText.textContent = "✅ Отчёт о выполнении задания успешно отправлен!";
    showToast(`🎉 Отчёт класса ${className} успешно отправлен!`);
    document.getElementById("commentInput").value = "";
    setTimeout(() => closeEnvelope(), 1500);
  } catch (err) {
    console.error(err);
    pText.textContent = "❌ " + err.message;
    showToast("Ошибка: " + err.message);
    btn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initGarland();
  initSnow();
  renderCarousel();

  document.getElementById("closeLetterBtn").addEventListener("click", closeEnvelope);
  document.getElementById("envelopeOverlay").addEventListener("click", (e) => {
    if (e.target.id === "envelopeOverlay") closeEnvelope();
  });

  document.getElementById("fileInput").addEventListener("change", (e) => {
    const count = e.target.files.length;
    if (count === 0) {
      document.getElementById("fileHint").textContent = "Файлы не выбраны";
    } else {
      const totalMb = (Array.from(e.target.files).reduce((s, f) => s + f.size, 0) / (1024 * 1024)).toFixed(1);
      document.getElementById("fileHint").textContent = `Выбрано файлов: ${count} (общий размер: ${totalMb} МБ)`;
    }
  });

  document.getElementById("submitReportBtn").addEventListener("click", handleReportSubmit);
});
