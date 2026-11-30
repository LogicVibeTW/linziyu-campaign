export const site = {
  name: "林子宇",
  party: "台灣民眾黨",
  role: "新北市議員當選人", // 12/25 就職後改成「新北市議員」
  district: "板橋",
  slogan: "板橋林子宇 民眾及時雨",
  lead: "美國南加大公共政策碩士\n用專業與行動，為板橋服務",
  tags: ["#板橋", "#務實治理", "#民眾及時雨"],
  lineUrl: "https://line.me/R/ti/p/@384xzlnn?utm_source=website&utm_medium=cta",
  donateUrl: "https://donate.tpp.org.tw/support/LoUdcTJR#action",
  facebookUrl: "https://www.facebook.com/Judie.CY.Lin/?locale=zh_TW",
  facebookUtm: "https://www.facebook.com/Judie.CY.Lin/?locale=zh_TW&utm_source=website&utm_medium=social_card",
  instagramUrl: "https://www.instagram.com/judielin.1995/?utm_source=website&utm_medium=social_card",
  threadsUrl: "https://www.threads.com/@judielin.1995?utm_source=website&utm_medium=social_card",
  youtubeUrl: "https://www.youtube.com/@Judie1995?sub_confirmation=1&utm_source=website&utm_medium=social_card",
  youtubeChannelId: "UCYwrW6fF0ZJPaRpJEFfq96w",
  phone: "02-2250-8050",
  phoneHref: "tel:0222508050",
  address: "220 新北市板橋區雙十路一段 6 號",
  addressHref: "https://www.google.com/maps/search/?api=1&query=220+%E6%96%B0%E5%8C%97%E5%B8%82%E6%9D%BF%E6%A9%8B%E5%8D%80%E9%9B%99%E5%8D%81%E8%B7%AF%E4%B8%80%E6%AE%B5+6+%E8%99%9F",
  volunteerFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSe3Z3mSSenV6Ic3uBZLlmBrm2fXevVU27y7wg6MRkVK4foRfA/viewform?embedded=true",
  // 陳情與建議（唯一入口）。議員自建表單完成後，只要換掉這一行網址。
  petitionFormUrl: "https://forms.gle/BkXe2N9DrH5TaVfa8",
  policiesSheetUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZwGyQTZvDSGmHScKFtoIQOLeZOaUTEFcpSc0KyH295YbZVD0m7Lejd5W26hWuK8JH5744KNDb6O2P/pub?gid=0&single=true&output=csv",
  appearancesSheetUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZwGyQTZvDSGmHScKFtoIQOLeZOaUTEFcpSc0KyH295YbZVD0m7Lejd5W26hWuK8JH5744KNDb6O2P/pub?gid=1470007051&single=true&output=csv",
  liveSheetUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZwGyQTZvDSGmHScKFtoIQOLeZOaUTEFcpSc0KyH295YbZVD0m7Lejd5W26hWuK8JH5744KNDb6O2P/pub?gid=64483819&single=true&output=csv",
  scheduleSheetUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZwGyQTZvDSGmHScKFtoIQOLeZOaUTEFcpSc0KyH295YbZVD0m7Lejd5W26hWuK8JH5744KNDb6O2P/pub?gid=1275843698&single=true&output=csv",
  legalConsultUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfuFd6S3bj9rQLwH2ja9GO-1NEHIVLcxsFccodr2K60GxTcJg/viewform",
  // 問政與提案資料來源（「問政」分頁）。
  // 建好分頁並「發布到網路」後，把該分頁的 gid 填進下方網址的 gid=；留空則顯示「尚無紀錄」。
  councilSheetUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZwGyQTZvDSGmHScKFtoIQOLeZOaUTEFcpSc0KyH295YbZVD0m7Lejd5W26hWuK8JH5744KNDb6O2P/pub?gid=1449249805&single=true&output=csv",
  // 服務處資訊（「服務處」分頁，兩欄：field, value）。留空則只顯示下方預設的地址與電話。
  officeSheetUrl: "",
  // 自建陳情表單的後端（Google Apps Script 網頁應用程式網址，結尾是 /exec）。
  // 留空＝不顯示自建表單，陳情按鈕改連到上面的 Google 表單（petitionFormUrl）。
  // 【暫時關閉，12/25 就職後啟用】啟用時把下面這行網址填回 petitionApiUrl：
  // https://script.google.com/macros/s/AKfycbwkmtGVNCMExiestBnUMtdmLyZssfMGhHmwo4KU1dcJ7mRjnC-Gmnz2XpgbqLU60T4D/exec
  petitionApiUrl: "",
  // 勾選框旁的個資說明。請團隊依法規確認文字後，才填 petitionApiUrl 啟用表單。
  petitionConsentText:
    "我已閱讀並同意：我提供的姓名、聯絡方式、陳情內容與附件，僅用於處理本陳情案件及必要的聯繫。",
  // 公告彈窗資料來源（公告分頁）
  announcementSheetUrl:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZwGyQTZvDSGmHScKFtoIQOLeZOaUTEFcpSc0KyH295YbZVD0m7Lejd5W26hWuK8JH5744KNDb6O2P/pub?gid=1845712769&single=true&output=csv",
};

export const legalService = {
  title: "免費法律諮詢",
  team: "黃國昌律師團隊 X 林子宇服務團隊",
  schedule: "每週二、五 18:30–20:30",
  location: "黃國昌 X 林子宇聯合服務處｜新北市板橋區雙十路一段 6 號",
  note: "採預約制，建議事先電話或線上預約，以免現場久候。",
};

export const nav = [
  { label: "關於", href: "#about" },
  { label: "服務", href: "#service" },
  { label: "核心政見", href: "#policies" },
  { label: "問政", href: "#council" },
  { label: "最新", href: "#updates" },
  { label: "行程", href: "#schedule" },
  { label: "直播", href: "#live" },
  { label: "加入我們", href: "#join" },
  { label: "社群", href: "#media" },
  { label: "聯絡", href: "#contact" },
];

// 問政篩選：類型與議題的固定清單（試算表請用下拉選單限制，拼字必須一致）
export const councilTypes = ["質詢", "書面質詢", "提案", "預算審查"];
export const councilTopics = ["好孕", "安居", "寵物", "教育", "交通", "共融", "外送員友善", "其他"];
export const councilStatuses = ["已提出", "審議中", "已通過", "已落實", "未通過"];

export const meta = [
  { title: "身分", value: site.role },
  { title: "選區", value: "新北市第五選區 板橋" },
  { title: "關注議題", value: "交通、居住、寵物、教育、性別平權" },
  { title: "服務理念", value: "民眾及時雨，讓板橋宇眾不同" },
];

export const aboutCards = [
  {
    title: "公民參與",
    text: "建立更開放的溝通機制，讓政策不只被討論，也能被落實。",
  },
  {
    title: "透明治理",
    text: "公開決策流程，強化預算與成果的可視化。",
  },
  {
    title: "青年與家庭",
    text: "用可負擔的居住與就業支持，讓年輕人留在城市。",
  },
];

export const education = [
  "美國南加州大學公共政策管理學碩士",
  "國立成功大學台灣文學系學士",
  "國立蘭陽女中 語文資優班",
];

export const experience = [
  "新北市議員當選人（第五選區 板橋）",
  "立法委員黃國昌板橋服務處主任",
  "台灣民眾黨國際部主任",
  "台灣民眾黨發言人",
  "2024 年不分區立法委員被提名人",
  "台北市政府市長室聘用研究員",
];

// 政見資料已改由 Google 試算表驅動，請至 Policies 分頁編輯。
// 參見 src/hooks/usePolicies.js

export const joinActions = [
  {
    title: "加入官方 LINE",
    text: "第一時間收到志工任務、活動通知與最新政見進度，隨時掌握子宇的最新消息。",
    cta: "加入 LINE 好友",
    href: site.lineUrl,
    variant: "line",
  },
  {
    title: "支持方式",
    text: "支持選戰、贊助文宣與活動經費，可透過民眾黨政治獻金專戶捐款。",
    cta: "前往政治獻金捐款",
    href: site.donateUrl,
    variant: "donate",
    note: "依政治獻金法規定，捐款需填寫真實姓名及身分資料，請勿使用匿名或他人名義捐款。",
  },
];

export const news = [
  {
    date: "2026 / 03 / 02",
    title: "新北歡唱巴士",
    text: "活動紀錄與現場互動摘要，詳情以社群公告為準。",
  },
  {
    date: "2026 / 02 / 28",
    title: "2026 一日北高",
    text: "行程紀錄與沿途心得，詳情以社群公告為準。",
  },
  {
    date: "2026 / 待補",
    title: "掃市場拜票行程",
    text: "市場拜訪與民意交流重點，詳情以社群公告為準。",
  },
];

export const contactList = [
  { title: "LINE 官方帳號", value: "@384xzlnn（點擊加好友）", href: site.lineUrl },
  { title: "官方信箱", value: "judieteam@gmail.com", href: "mailto:judieteam@gmail.com" },
  { title: "聯絡電話", value: site.phone, href: site.phoneHref },
  { title: "服務處地址", value: site.address, href: site.addressHref },
];

export const privacyPolicy = {
  updated: "2026 年 10 月",
  sections: [
    {
      title: "一、適用範圍",
      body: "本隱私權政策適用於「林子宇競選網站」（以下稱本網站）。當您瀏覽本網站、填寫志工報名表單，或透過本網站連結至 LINE、Facebook、Instagram、YouTube 等第三方服務時，即適用本政策所載內容。",
    },
    {
      title: "二、蒐集的個人資料與用途",
      body: "本網站透過「志工報名表單」蒐集您主動提供的姓名、聯絡電話、Email（選填）、可協助項目、可配合時段及留言內容，僅用於志工任務分派、活動通知與競選團隊聯繫，不會轉作其他用途，亦不會出售或提供予無關第三方。",
    },
    {
      title: "三、第三方服務與 Cookie",
      body: "本網站使用以下第三方服務，各自可能依其自身政策蒐集資料：(1) Google 表單／試算表：用於接收志工報名資料，受 Google 隱私權政策規範；(2) Facebook 粉專嵌入元件：載入時可能由 Meta 設定 Cookie，受 Meta 資料政策規範；(3) LINE 官方帳號：點擊後將導向 LINE 平台，加好友後的互動資料由 LINE 平台處理；(4) Vercel Web Analytics：用於統計匿名瀏覽數據（如造訪頁數、裝置類型），不使用 Cookie、不蒐集可識別個人身分之資訊；(5) Google Fonts：載入網頁字體時，您的瀏覽器會與 Google 伺服器連線，可能傳輸 IP 位址等基本連線資訊；(6) Google Analytics 4：用於統計瀏覽行為（如瀏覽頁面、停留時間、流量來源與裝置類型），會在您的瀏覽器設定 Cookie，資料由 Google 處理，受 Google 隱私權政策規範，您可透過瀏覽器設定拒絕或刪除 Cookie；(7) 瀏覽器本機儲存：公告視窗被關閉後，會在您的瀏覽器記錄「已關閉」狀態，避免重複打擾，此紀錄僅存在您的裝置內，不會回傳至本網站。",
    },
    {
      title: "四、資料保存期間",
      body: "志工報名資料將保存至本次選舉活動結束後，或您主動要求刪除為止，屆時將依法刪除或去識別化處理。",
    },
    {
      title: "五、您的權利",
      body: "依據《個人資料保護法》，您就本網站蒐集之個人資料，得行使查詢、請求閱覽、請求製給複製本、請求補充或更正、請求停止蒐集處理或利用，以及請求刪除等權利。如需行使前述權利，請透過本頁面提供之電話或 LINE 官方帳號與我們聯繫。",
    },
    {
      title: "六、政策更新",
      body: "本政策將依法規或服務內容變動適時更新，最新版本將公告於本頁面。",
    },
  ],
};

// 林子宇的承諾：候選人簽署的公開承諾書。新增時，把圖檔放進 public/promises/，再照格式加一筆即可（新的放最前面）。
export const promises = [
  {
    id: "riverside-park",
    tag: "在地議題",
    title: "環河公園暨交通分隊選址公開承諾書",
    date: "2026/09/23",
    summary: "針對「板橋分局交通分隊暨香雅里環河公園市民活動中心新建工程」公開表態：",
    points: [
      "支持板橋分局交通分隊重新選址，不使用環河公園作為興建基地",
      "若另覓基地，支持香雅里活動中心與交通分隊「脫鉤」，另行尋求適當方式滿足居民活動空間需求",
    ],
    image: "/promises/riverside-park.jpg",
    imageAlt:
      "環河公園暨交通分隊選址公開承諾書，林子宇於 115 年 9 月 23 日簽署，兩項提問皆勾選「是」。",
  },
  {
    id: "firefighters",
    tag: "公共政策",
    title: "消防權益承諾書",
    date: "2026/08/25",
    summary: "承諾任期內重視消防權益，並推動三項措施：",
    points: [
      "補足消防人力：預算員額已達編制上限時，促成機關盡速擴編，並督促市府編列預算補齊實際員額",
      "增加輪休、降低工時：以實質增加輪休天數落實勤一休二，並嚴格監督排班機制",
      "保障消防隊員職業安全：各分隊落實消防衣除汙分區規劃，並裝設車庫車輛廢氣排氣收集系統",
    ],
    image: "/promises/firefighters.jpg",
    imageAlt:
      "消防權益承諾書，候選人林子宇簽署，內容為補足消防人力、增加輪休降低工時、保障消防隊員職業安全三項承諾。",
  },
];

export const petitionCategories = [
  "交通",
  "環境衛生",
  "公共設施",
  "治安與消防",
  "社會福利",
  "教育",
  "寵物與動物",
  "其他",
];

// 陳情按鈕的去向：有自建表單就捲到頁面內的表單，否則開 Google 表單
export const petitionLink = site.petitionApiUrl
  ? { href: "#petition", external: false }
  : { href: site.petitionFormUrl, external: true };
