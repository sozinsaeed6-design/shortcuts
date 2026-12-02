const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQj5Ci33kza_R5PuS_nNgUUQ8zQXI-kdD4SzfXcumNb3h6ge3nkfwT61u2lIlO2qZ6uLG-QaY4JAmnv/pub?output=csv";

let data = [];

function group(cat, section, rows) {
  rows.forEach(r => data.push({ cat: cat, s: section, k: r[0], e: "", d: r[1] }));
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      row.push(current.trim());
      current = "";
    } else if ((char === "\n" || (char === "\r" && nextChar === "\n")) && !inQuotes) {
      if (char === "\r") i++;
      row.push(current.trim());
      rows.push(row);
      row = [];
      current = "";
    } else {
      current += char;
    }
  }
  if (current.length > 0 || row.length > 0) {
    row.push(current.trim());
    rows.push(row);
  }
  return rows;
}

function renderFallbackShortcuts() {
  data.length = 0;

  group("ویندۆز", "بنەڕەتی", [
    ["Ctrl + C", "کۆپی کردن"],
    ["Ctrl + V", "پەیست کردن"],
    ["Ctrl + X", "بڕین (Cut)"],
    ["Ctrl + Z", "گەڕانەوە بۆ دواوە (Undo)"],
    ["Ctrl + Y", "دووبارەکردنەوە (Redo)"],
    ["Ctrl + A", "دیاریکردنی هەموو"],
    ["Ctrl + S", "پاشەکەوتکردن (Save)"],
    ["Ctrl + P", "چاپکردن (Print)"],
    ["Ctrl + F", "گەڕان لە پەڕەدا"],
    ["Alt + Tab", "گۆڕینی نێوان پەنجەرە کراوەکان"],
    ["Alt + F4", "داخستنی پەنجەرەی چالاک"],
    ["Win + D", "پیشاندانی دیسکتۆپ"],
    ["Win + E", "کردنەوەی File Explorer"],
    ["Win + L", "قوفڵکردنی کۆمپیوتەر"],
    ["Win + Shift + S", "گرتنی وێنەی شاشە (Snipping Tool)"],
    ["Ctrl + Shift + Esc", "کردنەوەی Task Manager"]
  ]);

  group("Photoshop", "ئامراز و فەرمان", [
    ["Ctrl + J", "لەبەرگرتنەوەی لەیر (Duplicate Layer)"],
    ["Ctrl + T", "گۆڕینی قەبارە و سوڕاندن (Free Transform)"],
    ["Ctrl + D", "لابردنی دیاریکردن (Deselect)"],
    ["Ctrl + Shift + N", "دروستکردنی لەیری نوێ"],
    ["Ctrl + Alt + Z", "گەڕانەوەی چەند هەنگاوێک بۆ دواوە"],
    ["B", "ئامرازی فڵچە (Brush Tool)"],
    ["E", "ئامرازی سڕینەوە (Eraser Tool)"],
    ["V", "ئامرازی جوڵاندن (Move Tool)"],
    ["M", "دیاریکردنی لاکێشەیی (Marquee Tool)"]
  ]);

  group("Illustrator", "ئامراز و فەرمان", [
    ["V", "Selection Tool"],
    ["A", "Direct Selection Tool"],
    ["P", "Pen Tool"],
    ["T", "Type Tool"],
    ["Ctrl + G", "گرووپکردنی شێوەکان (Group)"],
    ["Ctrl + Shift + G", "هەڵوەشاندنەوەی گرووپ (Ungroup)"],
    ["Ctrl + Y", "بینینی هێڵەکان (Outline Mode)"]
  ]);

  group("Word", "دەستکاری و نووسین", [
    ["Ctrl + B", "تۆخکردنی نووسین (Bold)"],
    ["Ctrl + I", "لارکردنی نووسین (Italic)"],
    ["Ctrl + U", "هێڵدان لەژێر نووسین (Underline)"],
    ["Ctrl + E", "ناوەڕاستکردنی نووسین (Center)"],
    ["Ctrl + R", "ڕاستکردنی نووسین (Align Right)"],
    ["Ctrl + L", "چەپکردنی نووسین (Align Left)"],
    ["Ctrl + Enter", "دەستپێکردنی لاپەڕەی نوێ"]
  ]);

  group("Excel", "خشتە و خانەکان", [
    ["Ctrl + ;", "دانانی بەرواری ئەمڕۆ"],
    ["Ctrl + Shift + ;", "دانانی کاتی ئێستا"],
    ["Alt + =", "کۆکردنەوەی خێرا (AutoSum)"],
    ["Ctrl + Shift + L", "چالاککردن یان ناچالاککردنی فلتەر"],
    ["F2", "دەستکاریکردنی ناوەڕۆکی خانە"]
  ]);

  group("Chrome", "وێبگەڕ", [
    ["Ctrl + T", "کردنەوەی تابێکی نوێ"],
    ["Ctrl + Shift + T", "کردنەوەی ئەو تابەی تازە داخراوە"],
    ["Ctrl + W", "داخستنی تابی ئێستا"],
    ["Ctrl + Shift + N", "کردنەوەی پەنجەرەی تایبەت (Incognito)"],
    ["Ctrl + H", "بینینی مێژووی گەڕان (History)"],
    ["Ctrl + J", "بینینی داونلۆدەکان (Downloads)"]
  ]);
}

renderFallbackShortcuts();

async function loadShortcutsFromSheet() {
  try {
    const response = await fetch(SHEET_CSV_URL + "&t=" + Date.now());
    const csvText = await response.text();
    const rows = parseCSV(csvText);

    const parsed = [];
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (!r || r.length < 3 || !r[0] || !r[2]) continue;
      parsed.push({
        cat: r[0] || "",
        s: r[1] || "",
        k: r[2] || "",
        e: r[3] || "",
        d: r[4] || ""
      });
    }

    if (parsed.length > 0) {
      data.length = 0;
      parsed.forEach(item => data.push(item));
      document.dispatchEvent(new Event("shortcutsLoaded"));
      if (typeof render === "function") render();
      if (typeof init === "function") init();
    }
  } catch (err) {
    renderFallbackShortcuts();
    document.dispatchEvent(new Event("shortcutsLoaded"));
    if (typeof render === "function") render();
    if (typeof init === "function") init();
  }
}

loadShortcutsFromSheet();