// Light / Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const rootEl = document.documentElement;

function syncThemeButton(theme) {
  const isDark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '切換明亮模式' : '切換黑暗模式');
}

function setTheme(theme, persist = true) {
  rootEl.setAttribute('data-theme', theme);
  syncThemeButton(theme);
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }
}

syncThemeButton(rootEl.getAttribute('data-theme') || 'light');

themeToggle.addEventListener('click', () => {
  const current = rootEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  try {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light', false);
    }
  } catch (err) {
    setTheme(e.matches ? 'dark' : 'light', false);
  }
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Course Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');

function applyFilter(category) {
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });
  courseCards.forEach(card => {
    const categories = (card.dataset.category || '').split(/\s+/);
    const match = category === 'all' || categories.includes(category);
    card.style.display = match ? 'flex' : 'none';
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.category));
});

// Category Card Click -> Scroll & Filter
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    const target = card.dataset.filter;
    if (!target) return;
    applyFilter(target);
    document.getElementById('tutorials').scrollIntoView({ behavior: 'smooth' });
  });
});

// Course Outline Modal Data
const courseDetails = {
  notion1: {
    title: 'Notion 資料庫與知識管理實戰',
    meta: 'Notion · 約 40 分鐘',
    units: [
      '單元 1：認識 Block 區塊概念與高效快捷鍵排版',
      '單元 2：建立 Database 資料庫、多維度檢視（看板 / 行事曆 / 表格）',
      '單元 3：使用 Relation 關聯與 Rollup 自動彙整進度',
      '單元 4：整合打造個人儀表板與可重複使用的範本按鈕'
    ]
  },
  n8n1: {
    title: 'N8N 視覺化自動化工作流入門',
    meta: 'N8N · 約 50 分鐘',
    units: [
      '單元 1：認識 N8N 畫布介面、Trigger 觸發器與資料結構 (JSON)',
      '單元 2：使用 Schedule 定時排程與 Webhook 接收外部事件',
      '單元 3：IF 條件判斷、Switch 分流與資料格式轉換技巧',
      '單元 4：透過 HTTP Request 節點串接公開 API 實作'
    ]
  },
  canva1: {
    title: 'Canva 視覺排版與簡報設計技巧',
    meta: 'Canva · 約 35 分鐘',
    units: [
      '單元 1：版面四大原則（對齊、對比、留白、重複）快速上手',
      '單元 2：選擇適合主題的字體搭配與品牌色票組合',
      '單元 3：善用元素圖庫、智慧去背與圖層管理技巧',
      '單元 4：製作模組化簡報與社群貼文範本並匯出應用'
    ]
  },
  gas1: {
    title: 'Google Apps Script 試算表自動化',
    meta: 'Google Apps Script · 約 45 分鐘',
    units: [
      '單元 1：開啟 Apps Script 編輯器與撰寫第一個自動化函式',
      '單元 2：使用 SpreadsheetApp 讀取與批次寫入試算表資料',
      '單元 3：透過 MailApp / GmailApp 自動寄送客製化通知信',
      '單元 4：在試算表建立自訂選單按鈕與定時觸發器 (Triggers)'
    ]
  },
  n8n2: {
    title: 'N8N × Notion × AI 自動摘要機器人',
    meta: 'N8N · 約 60 分鐘',
    units: [
      '單元 1：設定訊息或表單觸發來源與欄位資料清理',
      '單元 2：串接 AI 節點自動萃取重點、分類標籤與待辦事項',
      '單元 3：設定 Notion API 權限並對應資料庫屬性欄位',
      '單元 4：實戰測試：自動將摘要寫入 Notion 並發送完成通知'
    ]
  },
  gas2: {
    title: 'Google 表單自動套版產生 PDF 報表',
    meta: 'Google Apps Script · 約 50 分鐘',
    units: [
      '單元 1：設計 Google 文件報表範本與 {{佔位符}} 標記',
      '單元 2：監聽 Google 表單送出事件 (onFormSubmit) 取得回覆內容',
      '單元 3：自動複製範本、替換文字內容並轉換匯出為 PDF',
      '單元 4：將產出的 PDF 歸檔至雲端硬碟並作為附件自動寄出'
    ]
  },
  linebot1: {
    title: 'LINE BOT 自動化機器人實戰（N8N / GAS）',
    meta: 'N8N / Google Apps Script · 約 75 分鐘',
    units: [
      '單元 1：申請 LINE Developers 帳號、建立 Messaging API 與取得 Channel Token',
      '單元 2：設定 Webhook 串接 N8N 工作流或 Google Apps Script Web App',
      '單元 3：實作關鍵字自動回覆、Flex Message 卡片與圖文選單互動',
      '單元 4：整合 Google Sheets 紀錄訊息與主動推播通知進階應用'
    ]
  }
};

const modal = document.getElementById('courseModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalList = document.getElementById('modalList');

document.querySelectorAll('.course-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const info = courseDetails[btn.dataset.course];
    if (!info) return;
    modalTitle.textContent = info.title;
    modalMeta.textContent = info.meta;
    modalList.innerHTML = info.units.map(u => `<li>${u}</li>`).join('');
    modal.classList.add('show');
  });
});

function closeModal() {
  modal.classList.remove('show');
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalConfirm').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('open');
  });
});

// Newsletter Submit
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formMsg = document.getElementById('formMsg');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!email) return;
  formMsg.style.color = '#fcd34d';
  formMsg.textContent = `感謝訂閱！最新教學通知將寄送至 ${email}`;
  emailInput.value = '';
});
