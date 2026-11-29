// 政見進度對應的樣式名稱（總覽圖與手風琴標籤共用）
export const STATUS_CLASS = {
  已完成: "done",
  部分完成: "partial",
  推動中: "doing",
  尚未開始: "todo",
};

export function statusClass(status) {
  return STATUS_CLASS[status] || "todo";
}
