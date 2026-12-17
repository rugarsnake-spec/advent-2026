export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  try {
    const bodyObj = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const { dayFolder, className, fileName, comment } = bodyObj;

    if (!dayFolder || !className || !fileName) {
      return res.status(400).json({ error: "Не переданы обязательные поля" });
    }

    const token = (process.env.YANDEX_TOKEN || "").trim();
    if (!token) {
      return res.status(500).json({ error: "Не настроен YANDEX_TOKEN в Vercel" });
    }

    const safeDay = sanitizePath(dayFolder);
    const safeClass = sanitizePath(className);
    const safeFile = sanitizePath(fileName);

    const rootDir = "Адвент-календарь 2026";
    const dayDir = rootDir + "/" + safeDay;
    const classDir = dayDir + "/" + safeClass;

    const r1 = await createYandexFolder(token, rootDir);
    if (r1.status !== 201 && r1.status !== 409) {
      return res.status(502).json({ error: "Ошибка папки (" + r1.status + "): " + r1.text });
    }
    await createYandexFolder(token, dayDir);
    await createYandexFolder(token, classDir);

    const now = new Date(Date.now() + 3 * 3600 * 1000);
    const timePrefix = now.toISOString().slice(11, 19).replace(/:/g, "-");
    const finalFileName = safeClass + "_" + timePrefix + "_" + safeFile;
    const diskFilePath = classDir + "/" + finalFileName;

    if (comment && comment.trim().length > 0) {
      const txtPath = classDir + "/" + safeClass + "_" + timePrefix + "_комментарий.txt";
      const txtRes = await getYandexUploadUrl(token, txtPath);
      if (txtRes.href) {
        const nl = String.fromCharCode(10);
        const textBody = [
          "Класс: " + className,
          "Задание: " + dayFolder,
          "Время (МСК): " + now.toISOString().replace("T", " ").slice(0, 19),
          "Комментарий:",
          comment.trim()
        ].join(nl);
        await fetch(txtRes.href, { method: "PUT", body: textBody });
      }
    }

    const uploadRes = await getYandexUploadUrl(token, diskFilePath);
    if (!uploadRes.href) {
      return res.status(502).json({ error: "Ответ Яндекса (" + uploadRes.status + "): " + uploadRes.text });
    }

    return res.status(200).json({ uploadUrl: uploadRes.href, savedAs: finalFileName });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Ошибка сервера" });
  }
}

function sanitizePath(str) {
  return String(str).replace(/[\\/:*?"<>|]/g, "_").trim();
}

function getYandexApiBase() {
  return "https://" + "cloud-api.yandex.net" + "/v1/disk";
}

async function createYandexFolder(token, folderPath) {
  const endpoint = getYandexApiBase() + "/resources?path=" + encodeURIComponent(folderPath);
  const res = await fetch(endpoint, {
    method: "PUT",
    headers: { Authorization: "OAuth " + token },
  });
  return { status: res.status, text: await res.text() };
}

async function getYandexUploadUrl(token, filePath) {
  const endpoint = getYandexApiBase() + "/resources/upload?path=" + encodeURIComponent(filePath) + "&overwrite=true";
  const res = await fetch(endpoint, {
    method: "GET",
    headers: { Authorization: "OAuth " + token },
  });
  const text = await res.text();
  if (!res.ok) return { href: null, status: res.status, text: text };
  const data = JSON.parse(text);
  return { href: data.href || null, status: res.status, text: text };
}
