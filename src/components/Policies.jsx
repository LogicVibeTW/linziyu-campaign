import { useState, useRef, useEffect } from "react";
import { usePolicies } from "../hooks/usePolicies";
import { statusClass } from "../utils/policyStatus";

function AccordionItem({ category }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState("0px");

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setMaxHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setMaxHeight("0px");
    }
  }, [isOpen]);

  return (
    <div className={`policy-accordion-item ${isOpen ? "is-open" : ""}`}>
      <button
        type="button"
        className="policy-accordion-header"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
      >
        <div>
          <div className="policy-accordion-title">{category.title}</div>
          <div className="policy-accordion-subtitle">{category.subtitle}</div>
        </div>
        <span className="policy-accordion-chevron" aria-hidden="true">
          {isOpen ? "－" : "＋"}
        </span>
      </button>

      <div className="policy-accordion-collapse" style={{ maxHeight }}>
        <div ref={contentRef} className="policy-accordion-body">
          {category.items.map((item, index) => (
            <div className="policy-accordion-row" key={item.title}>
              <div className="policy-accordion-index">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <div className="policy-row-head">
                  <h3>{item.title}</h3>
                  {item.status && (
                    <span className={`policy-status policy-status-${statusClass(item.status)}`}>
                      {item.status}
                    </span>
                  )}
                </div>
                <p>{item.text}</p>
                {item.progressNote && (
                  <p className="policy-progress">
                    <strong>目前進度：</strong>
                    {item.progressNote}
                    {item.updated ? `（${item.updated} 更新）` : ""}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Policies() {
  const { categories, loading, error } = usePolicies();

  return (
    <section className="section" id="policies">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="section-label">核心政見</div>
          <h2>優先推動的政見方向</h2>
          <p>點擊分類展開詳細內容，完整政見將陸續補充細節與時程。</p>
        </div>

        {loading && <div className="sheet-status">政見內容載入中…</div>}
        {error && (
          <div className="sheet-status sheet-status-error">
            政見內容暫時無法讀取，請稍後再試。
          </div>
        )}
        {categories && categories.length === 0 && !loading && (
          <div className="sheet-status">目前尚未設定政見內容。</div>
        )}

        {categories && categories.length > 0 && (
          <div className="policy-accordion">
            {categories.map((category) => (
              <AccordionItem key={category.id} category={category} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
