import { useMemo, useState } from "react";
import { useCouncil } from "../hooks/useCouncil";
import { councilTypes, councilTopics } from "../data/content";

const PAGE_SIZE = 6;

// 只顯示資料裡真的有的選項，並依固定清單排序，沒列在清單的排在最後
function buildOptions(values, order) {
  const present = [...new Set(values.filter(Boolean))];
  return present.sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

function FilterRow({ label, options, value, onChange }) {
  if (options.length < 2) return null;
  return (
    <div className="council-filter-row" role="group" aria-label={label}>
      <span className="council-filter-label">{label}</span>
      <div className="council-chips">
        {["全部", ...options].map((opt) => {
          const selected = (opt === "全部" && value === "") || opt === value;
          return (
            <button
              key={opt}
              type="button"
              className={`council-chip${selected ? " is-selected" : ""}`}
              aria-pressed={selected}
              onClick={() => onChange(opt === "全部" ? "" : opt)}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Council() {
  const { records, loading, error } = useCouncil();
  const [type, setType] = useState("");
  const [topic, setTopic] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const typeOptions = useMemo(() => buildOptions(records.map((r) => r.type), councilTypes), [records]);
  const topicOptions = useMemo(() => buildOptions(records.map((r) => r.topic), councilTopics), [records]);

  const filtered = records.filter(
    (r) => (!type || r.type === type) && (!topic || r.topic === topic)
  );
  const shown = filtered.slice(0, visible);

  function change(setter) {
    return (v) => {
      setter(v);
      setVisible(PAGE_SIZE);
    };
  }

  return (
    <section className="section alt" id="council">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="section-label">問政</div>
          <h2>問政與提案</h2>
          <p>質詢、提案與預算審查的公開紀錄，每一筆都標示目前進度。</p>
        </div>

        {loading && <div className="sheet-status">問政紀錄載入中…</div>}
        {error && (
          <div className="sheet-status sheet-status-error">
            問政紀錄暫時無法讀取，請稍後再試。
          </div>
        )}

        {!loading && !error && records.length === 0 && (
          <div className="appearance-empty reveal">
            就職後，質詢與提案紀錄會公開在這裡。
          </div>
        )}

        {records.length > 0 && (
          <>
            <div className="council-filters">
              <FilterRow label="類型" options={typeOptions} value={type} onChange={change(setType)} />
              <FilterRow label="議題" options={topicOptions} value={topic} onChange={change(setTopic)} />
            </div>

            <div className="council-count" role="status" aria-live="polite">
              共 {filtered.length} 筆紀錄
            </div>

            {filtered.length === 0 ? (
              <div className="appearance-empty">這個條件下沒有紀錄，請換一個篩選。</div>
            ) : (
              <div className="council-grid">
                {shown.map((r) => (
                  <article className="council-card" key={r.id}>
                    <div className="council-meta">
                      <span className="council-date">{r.date}</span>
                      {r.type && <span className="council-tag">{r.type}</span>}
                      {r.topic && <span className="council-tag council-tag-topic">{r.topic}</span>}
                    </div>
                    <h3>{r.title}</h3>
                    {r.summary && <p>{r.summary}</p>}
                    {r.status && (
                      <div className="council-status">
                        <span className="council-status-label">進度</span>
                        <span className="council-status-value">{r.status}</span>
                      </div>
                    )}
                    {(r.videoUrl || r.docUrl) && (
                      <div className="council-links">
                        {r.videoUrl && (
                          <a href={r.videoUrl} target="_blank" rel="noreferrer">
                            觀看影片
                          </a>
                        )}
                        {r.docUrl && (
                          <a href={r.docUrl} target="_blank" rel="noreferrer">
                            查看文件
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {filtered.length > visible && (
              <div className="council-more">
                <button type="button" className="btn ghost" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  看更多（還有 {filtered.length - visible} 筆）
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
