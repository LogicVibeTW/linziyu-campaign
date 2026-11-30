import { useRef, useState } from "react";
import { site, petitionCategories } from "../data/content";
import { prepareFile, ALLOWED_ACCEPT } from "../utils/imageCompress";

const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 7 * 1024 * 1024;

const EMPTY = { name: "", phone: "", email: "", category: "", location: "", content: "" };

export default function PetitionForm() {
  const [values, setValues] = useState(EMPTY);
  const [files, setFiles] = useState([]); // { name, mime, size, data }
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | processing | sending | success | error
  const [message, setMessage] = useState("");
  const [caseId, setCaseId] = useState("");
  const startedAt = useRef(Date.now());
  const honeypot = useRef(null);

  function set(field) {
    return (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  }

  async function onPickFiles(e) {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";
    if (picked.length === 0) return;
    if (files.length + picked.length > MAX_FILES) {
      setStatus("error");
      setMessage(`最多可附 ${MAX_FILES} 個檔案。`);
      return;
    }
    setStatus("processing");
    setMessage("");
    try {
      const prepared = [];
      for (const f of picked) prepared.push(await prepareFile(f));
      const total = [...files, ...prepared].reduce((s, f) => s + f.size, 0);
      if (total > MAX_TOTAL_BYTES) throw new Error("附件總量太大，請減少檔案或改用 LINE 傳送。");
      setFiles((cur) => [...cur, ...prepared]);
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setMessage(err.message || "附件處理失敗，請重新選擇。");
    }
  }

  function removeFile(index) {
    setFiles((cur) => cur.filter((_, i) => i !== index));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending" || status === "processing") return;

    const phoneDigits = values.phone.replace(/\D/g, "");
    if (phoneDigits.length < 8 || phoneDigits.length > 12) {
      setStatus("error");
      setMessage("請填寫正確的聯絡電話，我們需要用它聯繫您。");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("請先閱讀並勾選個人資料使用說明。");
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch(site.petitionApiUrl, {
        method: "POST",
        // 不指定 Content-Type：維持「簡單請求」，Apps Script 才不會被瀏覽器的預檢擋下
        body: JSON.stringify({
          ...values,
          consent: true,
          website: honeypot.current ? honeypot.current.value : "",
          elapsed: Date.now() - startedAt.current,
          files,
        }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "server");
      setCaseId(json.caseId || "");
      setValues(EMPTY);
      setFiles([]);
      setConsent(false);
      startedAt.current = Date.now();
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("送出失敗，您的資料還在，請稍後再按一次送出；若仍不行，請改用下方的備用表單或加入官方 LINE。");
    }
  }

  if (status === "success") {
    return (
      <div className="petition-success" role="status">
        <h3>已收到您的陳情</h3>
        {caseId && (
          <p>
            案件編號：<strong>{caseId}</strong>
            <br />
            請保留此編號，聯繫服務處時提供給我們。
          </p>
        )}
        <p>服務處會依序處理，並以您留下的電話或信箱與您聯繫。</p>
        <button type="button" className="btn ghost" onClick={() => setStatus("idle")}>
          再送一件
        </button>
      </div>
    );
  }

  const busy = status === "sending" || status === "processing";

  return (
    <form className="petition-form" onSubmit={onSubmit} noValidate={false}>
      <div className="petition-grid">
        <label className="petition-field">
          <span>姓名 <em>必填</em></span>
          <input type="text" value={values.name} onChange={set("name")} required maxLength={40} autoComplete="name" />
        </label>
        <label className="petition-field">
          <span>聯絡電話 <em>必填</em></span>
          <input type="tel" inputMode="tel" value={values.phone} onChange={set("phone")} required maxLength={20} autoComplete="tel" />
        </label>
        <label className="petition-field">
          <span>電子信箱</span>
          <input type="email" value={values.email} onChange={set("email")} maxLength={80} autoComplete="email" />
        </label>
        <label className="petition-field">
          <span>陳情類別 <em>必填</em></span>
          <select value={values.category} onChange={set("category")} required>
            <option value="">請選擇</option>
            {petitionCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="petition-field">
        <span>問題發生的地點 <em>必填</em></span>
        <input type="text" value={values.location} onChange={set("location")} required maxLength={120} placeholder="例如：板橋區○○路與○○街口" />
      </label>

      <label className="petition-field">
        <span>陳情內容 <em>必填</em></span>
        <textarea value={values.content} onChange={set("content")} required rows={6} maxLength={2000} placeholder="請說明發生什麼事、希望如何處理" />
      </label>

      <div className="petition-field">
        <span>附上照片或文件（選填，最多 {MAX_FILES} 個）</span>
        <p className="petition-hint">可傳照片、PDF、Word（.docx）。照片會自動縮小，不必另外處理。</p>
        <label className="btn ghost petition-file-btn">
          選擇照片或檔案
          <input type="file" accept={ALLOWED_ACCEPT} multiple onChange={onPickFiles} disabled={busy || files.length >= MAX_FILES} />
        </label>
        {files.length > 0 && (
          <ul className="petition-files">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`}>
                <span>{f.name}（{Math.max(1, Math.round(f.size / 1024))} KB）</span>
                <button type="button" onClick={() => removeFile(i)} aria-label={`移除 ${f.name}`}>移除</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 防機器人欄位：真人看不到也不會填 */}
      <div className="petition-trap" aria-hidden="true">
        <label>
          網站
          <input type="text" tabIndex={-1} autoComplete="off" ref={honeypot} />
        </label>
      </div>

      <label className="petition-consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>{site.petitionConsentText}</span>
      </label>

      <div className="petition-actions">
        <button type="submit" className="btn primary" disabled={busy}>
          {status === "sending" ? "送出中，請稍候…" : status === "processing" ? "處理附件中…" : "送出陳情"}
        </button>
      </div>

      <div className="petition-message" role="alert" aria-live="assertive">
        {status === "error" && message}
      </div>
    </form>
  );
}
