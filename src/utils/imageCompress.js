// 陳情附件處理：照片在瀏覽器端先縮圖，PDF／Word 檢查大小後轉成 base64

export const ALLOWED_ACCEPT = "image/*,.pdf,.docx";
const DOC_MAX_BYTES = 3 * 1024 * 1024;
const IMAGE_MAX_SIDE = 1600;
const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function readBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.onerror = () => reject(new Error("讀取檔案失敗，請重新選擇。"));
    reader.readAsDataURL(blob);
  });
}

async function loadBitmap(file) {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      /* 改用 Image 元素再試一次 */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    return await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("decode"));
      img.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function compressImage(file) {
  let bitmap;
  try {
    bitmap = await loadBitmap(file);
  } catch {
    throw new Error(`「${file.name}」格式無法處理，請改傳 JPG 或 PNG 照片。`);
  }
  const w = bitmap.width;
  const h = bitmap.height;
  const scale = Math.min(1, IMAGE_MAX_SIDE / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8));
  if (!blob) throw new Error(`「${file.name}」處理失敗，請改傳其他照片。`);
  return {
    name: file.name.replace(/\.[^.]+$/, "") + ".jpg",
    mime: "image/jpeg",
    size: blob.size,
    data: await readBase64(blob),
  };
}

export async function prepareFile(file) {
  const lower = file.name.toLowerCase();
  if (file.type.startsWith("image/")) return compressImage(file);

  const isPdf = file.type === "application/pdf" || lower.endsWith(".pdf");
  const isDocx = file.type === DOCX_MIME || lower.endsWith(".docx");
  if (!isPdf && !isDocx) {
    throw new Error(`「${file.name}」不是支援的格式，僅接受照片、PDF 與 Word（.docx）。`);
  }
  if (file.size > DOC_MAX_BYTES) {
    throw new Error(`「${file.name}」超過 3 MB，請縮小檔案或改用 LINE 傳送。`);
  }
  return {
    name: file.name,
    mime: isPdf ? "application/pdf" : DOCX_MIME,
    size: file.size,
    data: await readBase64(file),
  };
}
