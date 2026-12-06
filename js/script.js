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
    const match = category === 'all' || card.dataset.category === category;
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
    applyFilter(target);
    document.getElementById('tutorials').scrollIntoView({ behavior: 'smooth' });
  });
});

// Course Outline Modal Data
const courseDetails = {
  win: {
    title: 'Windows 檔案管理與效率快捷鍵',
    meta: '基礎入門 · 約 30 分鐘',
    units: [
      '單元 1：認識本機磁碟、桌面與檔案總管',
      '單元 2：建立好找的資料夾命名與分類規則',
      '單元 3：必學快捷鍵（複製、貼上、切換視窗、螢幕截圖）',
      '單元 4：資源回收筒與雲端備份基本觀念'
    ]
  },
  excel: {
    title: 'Excel 常用函數與表格整理',
    meta: '辦公軟體 · 約 45 分鐘',
    units: [
      '單元 1：儲存格格式、凍結窗格與快速填滿',
      '單元 2：基礎統計函數 SUM、AVERAGE、COUNTIF',
      '單元 3：條件判斷 IF 與跨表查詢 XLOOKUP',
      '單元 4：一鍵建立視覺化圖表與列印設定'
    ]
  },
  html: {
    title: 'HTML 與 CSS 網頁設計入門',
    meta: '程式網頁 · 約 60 分鐘',
    units: [
      '單元 1：認識網頁結構與常用 HTML 標籤',
      '單元 2：使用 CSS 設定字體、色彩與間距',
      '單元 3：Flexbox 與 Grid 響應式排版基礎',
      '單元 4：實作個人作品集首頁並預覽效果'
    ]
  },
  word: {
    title: 'Word 長文件排版與目錄自動生成',
    meta: '辦公軟體 · 約 40 分鐘',
    units: [
      '單元 1：善用「樣式」統一標題與內文格式',
      '單元 2：插入分節符號與自訂頁碼',
      '單元 3：圖片文繞圖與表格跨頁標題列設定',
      '單元 4：一鍵產生與更新自動目錄'
    ]
  },
  git: {
    title: 'Git 版本控制基礎觀念',
    meta: '程式網頁 · 約 50 分鐘',
    units: [
      '單元 1：為什麼需要版本控制？',
      '單元 2：使用 git init 建立本地儲存庫',
      '單元 3：git status、git add 與 git commit 流程',
      '單元 4：查看歷史紀錄與分支概念簡介'
    ]
  },
  ai: {
    title: '網路資安防護與 AI 提問技巧',
    meta: '資安與 AI · 約 35 分鐘',
    units: [
      '單元 1：辨識常見釣魚郵件與詐騙連結',
      '單元 2：高強度密碼原則與雙重驗證 (2FA)',
      '單元 3：AI 提示詞公式：角色 + 任務 + 格式限制',
      '單元 4：AI 輔助摘要文章與整理會議紀錄實戰'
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
  formMsg.style.color = '#5eead4';
  formMsg.textContent = `感謝訂閱！最新教學通知將寄送至 ${email}`;
  emailInput.value = '';
});
