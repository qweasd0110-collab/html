// ==========================================
// JavaScript 教學專頁腳本 (js/script.js)
// 開啟 Chrome 按 F12 → Console 即可查看所有輸出結果
// 編號與標題已與 js/index.html 各小節完全同步
// ==========================================

// 1. let 與 const 的差別與使用情境（var · let · const 實戰程式碼說明）
console.group('📘 1. var · let · const 實戰程式碼說明');
{
  function sayHello() {
    var message = 'Hello';
    console.log('var 第一次:', message);

    var message = 'Hi'; // 重複宣告會覆蓋前面的值
    console.log('var 重複宣告覆蓋後:', message);
  }
  sayHello();

  let score = 0;
  score += 10;
  score += 5;
  score = 10;
  console.log('let 分數:', score);

  const user = 'Alice';
  console.log('const 使用者:', user);
}
console.groupEnd();

// 2. DOM 操作與事件監聽（即時互動實驗區）
console.info('🧩 2. 即時互動實驗區：點擊頁面按鈕或輸入文字即可在 Console 查看事件紀錄');

(function () {
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { }
      themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
      console.log('🎨 [2. 即時互動實驗區] 主題切換為:', next);
    });
  }

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  const jsDemoBox = document.getElementById('jsDemoBox');
  const jsStatus = document.getElementById('jsStatus');
  const jsCountBtn = document.getElementById('jsCountBtn');
  const jsHighlightBtn = document.getElementById('jsHighlightBtn');
  const jsResetBtn = document.getElementById('jsResetBtn');
  const jsNameInput = document.getElementById('jsNameInput');
  const jsEcho = document.getElementById('jsEcho');
  let clickCount = 0;

  if (jsCountBtn && jsHighlightBtn && jsResetBtn && jsNameInput) {
    jsCountBtn.addEventListener('click', () => {
      clickCount += 1;
      jsStatus.textContent = `目前點擊次數：${clickCount} 次`;
      console.log('🖱️ [2. 即時互動實驗區] 點擊 +1，目前次數:', clickCount);
    });

    jsHighlightBtn.addEventListener('click', () => {
      const isHighlighted = jsDemoBox.classList.toggle('highlighted');
      console.log('✨ [2. 即時互動實驗區] 切換高亮狀態:', isHighlighted);
    });

    jsResetBtn.addEventListener('click', () => {
      clickCount = 0;
      jsStatus.textContent = '目前點擊次數：0 次';
      jsDemoBox.classList.remove('highlighted');
      jsNameInput.value = '';
      jsEcho.textContent = '即時預覽：尚未輸入文字';
      console.log('🔄 [2. 即時互動實驗區] 已重設');
    });

    jsNameInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      jsEcho.textContent = val ? `即時預覽：${val}` : '即時預覽：尚未輸入文字';
      console.log('⌨️ [2. 即時互動實驗區] 輸入內容:', val || '(空白)');
    });
  }
})();

// 3. 資料型別（Data Type）
console.group('📙 3. 資料型別（Data Type）');

// 3-1. 核心觀念
console.group('3-1. 核心觀念');
{
  // 基本型別 (Primitive Types) 存在 Stack，複製時為「值」的複製
  let a = 10;
  let b = a;
  b = 20;
  console.log('基本型別 (Stack) -> a:', a, 'b:', b);

  // 物件型別 (Object Types) 存在 Heap，變數保存「參照位址」
  let obj1 = { name: '蘋果' };
  let obj2 = obj1;
  obj2.name = '香蕉';
  console.log('物件型別 (Heap 參照) -> obj1.name:', obj1.name, 'obj2.name:', obj2.name);

  // 動態型別 (Dynamic Typing)
  let dynamicVal = '文字';
  console.log('動態型別 1:', dynamicVal, typeof dynamicVal);
  dynamicVal = 100;
  console.log('動態型別 2:', dynamicVal, typeof dynamicVal);
}
console.groupEnd();

// 3-2. 生活化案例（廚房容器比喻）
console.group('3-2. 生活化案例（廚房容器比喻）');
{
  let productName = '蘋果';                 // String：珍珠項鍊
  let price = 30;                           // Number：計算數值
  let isOnSale = true;                      // Boolean：開關 (true / false)
  let drawer = { item: '湯匙', count: 2 };  // Object：置物櫃
  let fruits = ['蘋果', '香蕉', '西瓜'];    // Array：分類收納盒

  console.log('String:', productName, typeof productName);
  console.log('Number:', price, typeof price);
  console.log('Boolean:', isOnSale, typeof isOnSale);
  console.log('Object:', drawer, typeof drawer);
  console.log('Array:', fruits, '是否為陣列:', Array.isArray(fruits));
}
console.groupEnd();

// 3-3. 字串的 + 與轉成數字後的 + 差異
console.group('3-3. 字串的 + 與轉成數字後的 + 差異');
{
  let inputPrice = '199';
  let shippingFee = '60';

  // 1. 字串的 + ：文字串接
  console.log('字串的 +（串接）:', inputPrice + shippingFee, typeof (inputPrice + shippingFee));

  // 2A. 轉成數字後的 +（計算時臨時轉型，原變數仍為 string）
  let total = Number(inputPrice) + Number(shippingFee);
  console.log('轉成數字的 +（臨時轉型）:', total, typeof total);
  console.log('原變數型別仍為:', typeof inputPrice, typeof shippingFee);

  // 2B. 轉成數字後的 +（重新賦值轉型，原變數變成 number）
  inputPrice = Number(inputPrice);
  shippingFee = Number(shippingFee);
  console.log('轉成數字的 +（重新賦值後）:', inputPrice + shippingFee, typeof inputPrice);
}
console.groupEnd();

// 3-4. null 與 undefined 的本質差異
console.group('3-4. null 與 undefined 的本質差異');
{
  let x;
  console.log('x (未賦值):', x, typeof x); // 輸出 undefined 'undefined'

  let y = null;
  console.log('y (刻意設為空值):', y, typeof y); // 輸出 null 'object'

  // 1. 數字運算 (+ 1)
  console.log('x + 1:', x + 1, typeof (x + 1)); // 輸出 NaN 'number'
  console.log('y + 1:', y + 1, typeof (y + 1)); // 輸出 1 'number'

  // 2. 字串串接 (+ "1")
  x = x + '1';
  y = y + '1';
  console.log('x + "1":', x, typeof x); // 輸出 "undefined1" 'string'
  console.log('y + "1":', y, typeof y); // 輸出 "null1" 'string'
}
console.groupEnd();

console.groupEnd();

// 4. 解構賦值（Destructuring）與樣板字串（Template Literals）
console.group('📗 4. 解構賦值與樣板字串');

// 4-1. 解構賦值（Destructuring）
console.group('4-1. 解構賦值（Destructuring）');
const course = {
  title: 'JavaScript 入門',
  teacher: 'Chiou',
  level: '基礎'
};
const { title, teacher: author, price = 0 } = course;
console.log('物件解構:', { title, author, price });

const skills = ['HTML', 'CSS', 'JavaScript'];
const [first, second, third] = skills;
console.log('陣列解構:', first, second, third);
console.groupEnd();

// 4-2. 樣板字串（Template Literals）
console.group('4-2. 樣板字串（Template Literals）');
const summary = `課程：${title}（講師：${author}）
核心技能：${first} / ${second} / ${third}
價格：${price === 0 ? '免費學習' : price + ' 元'}`;
console.log(summary);
console.groupEnd();

console.groupEnd();

// 5. Function 函式
console.group('⚙️ 5. Function 函式');

function celsiusToFahrenheit(celsius) {
  return celsius * 1.8 + 32;
}

let C = 40;
console.log('攝氏 ' + C + ' 度等於華氏： ' + celsiusToFahrenheit(C) + ' 度'); // 輸出 攝氏 40 度等於華氏： 104 度

// 5-3. 傳統函式宣告、呼叫與箭頭函式
console.group('5-3. 傳統函式與箭頭函式（果汁機實作）');

function makeJuice(fruit1, fruit2) {
  let juice = fruit1 + '混搭' + fruit2 + '汁';
  return juice;
}

let myDrink = makeJuice('蘋果', '鳳梨');
console.log(myDrink);                    // 輸出「蘋果混搭鳳梨汁」
console.log(makeJuice('香蕉', '草莓')); // 輸出「香蕉混搭草莓汁」

// ⚠️ 順序警告：先呼叫後宣告箭頭函式
// 錯誤原因：
// 1. 箭頭函式是透過 const 宣告的變數，不像傳統 function 具有「函式提升 (Hoisting)」。
// 2. const / let 在宣告之前處於「暫時死區 (TDZ, Temporal Dead Zone)」，
//    因此在執行到 const add = ... 之前呼叫 add(5, 10)，會直接拋出：
//    ReferenceError: Cannot access 'add' before initialization
{
  try {
    console.log(add(5, 10)); // ❌ 在 const 初始化前呼叫，會觸發 ReferenceError
  } catch (err) {
    console.error('❌ 錯誤示範（先呼叫後宣告箭頭函式）:', err.name, '-', err.message);
  }
  const add = (a, b) => a + b;
  console.log('✅ 宣告後再呼叫 add(5, 10):', add(5, 10)); // 輸出 15
}

console.groupEnd();

console.groupEnd();

// 5-1. 頁面攝氏轉華氏互動綁定
(function () {
  const celsiusInput = document.getElementById('celsiusInput');
  const convertTempBtn = document.getElementById('convertTempBtn');
  const tempResult = document.getElementById('tempResult');

  if (celsiusInput && convertTempBtn && tempResult) {
    function handleConvert() {
      const val = Number(celsiusInput.value);
      if (Number.isNaN(val)) {
        tempResult.textContent = '請輸入有效的數字';
        return;
      }
      const f = celsiusToFahrenheit(val);
      const msg = `攝氏 ${val} 度等於華氏：${f} 度`;
      tempResult.textContent = msg;
      console.log('🌡️ [5. Function]', msg);
    }

    convertTempBtn.addEventListener('click', handleConvert);
    celsiusInput.addEventListener('input', handleConvert);
  }
})();
