import { useMemo } from "react";
import { useSheetData } from "./useSheetData";
import { site } from "../data/content";

function toTime(value) {
  const t = Date.parse((value || "").trim().replace(/-/g, "/"));
  return Number.isNaN(t) ? 0 : t;
}

export function useCouncil() {
  const { data, loading, error } = useSheetData(site.councilSheetUrl);

  const records = useMemo(() => {
    if (!data) return [];
    return data
      .filter((row) => row.title && row.title.trim() !== "")
      .map((row, index) => ({
        id: `${row.date}-${index}`,
        date: (row.date || "").trim(),
        time: toTime(row.date),
        type: (row.type || "").trim(),
        topic: (row.topic || "").trim(),
        title: row.title.trim(),
        summary: (row.summary || "").trim(),
        status: (row.status || "").trim(),
        videoUrl: (row.video_url || "").trim(),
        docUrl: (row.doc_url || "").trim(),
      }))
      .sort((a, b) => b.time - a.time);
  }, [data]);

  // 尚未設定試算表網址時，不顯示「載入中」，直接當作沒有資料
  if (!site.councilSheetUrl) return { records: [], loading: false, error: null };
  return { records, loading, error };
}
