(() => {
  'use strict';

  const storageKey = 'garden-plumber-language';
  const language = localStorage.getItem(storageKey) === 'en' ? 'en' : 'zh-Hant';
  const english = language === 'en';

  const fixed = {
    '花園水管師｜水路謎題': 'Garden Plumber | Waterway Puzzle',
    '花園水管師': 'Garden Plumber',
    '一段水路，一場靜心的推理': 'One waterway, one mindful puzzle',
    '讓每一滴水，': 'Let every drop ',
    '走過': 'find ',
    '正確的路。': 'the right path.',
    '轉動石板上的水道，引導月泉經過三座泉眼，最後抵達花朵。看似相連，未必是答案。': 'Rotate the stone channels and guide Moon Spring through three wells before it reaches the flower. A connected path is not always the answer.',
    '點一下旋轉 90°；左上格從上方進水。': 'Tap a tile to rotate it 90°. Water enters from above at the top-left tile.',
    '水流須依序經過': 'Water must pass through',
    '，少一個也不算完成。': 'in order. Missing one does not count.',
    '從最底排右起第二格向下澆花。想在限定步數內過關，還得精打細算。': 'Water the flower from the second tile from the right on the bottom row. Clear each puzzle within its move limit to earn the best result.',
    '▣ 遊戲錢包': '▣ Game Wallet',
    '0 金幣': '0 Coins',
    '查看收入': 'View earnings',
    '遊戲金幣': 'Game coins',
    '花譜 1 / 11': 'Flower Book 1 / 11',
    '查看種子到盛開的九個階段': 'View the nine stages from seed to bloom',
    '前往關卡': 'Go to level',
    '前往': 'Go',
    '每種花共九個成長階段。首次啟動贈送 1,000 金幣。第 k 種花每關給 k×100 金幣，第 5 關除蟲、第 8 關施肥各另加 50；除蟲也計入培育進度，重玩不重複領獎。': 'Each flower has nine growth stages. Your first launch grants 1,000 coins. Each first clear awards 100 × the flower number; pest control on stage 5 and fertilising on stage 8 add 50 coins. Replays do not award coins twice.',
    '沒有倒數，只有好奇心。': 'No countdown—only curiosity.',
    '5 / 5 命': '5 / 5 Lives',
    '補充生命': 'Refill lives',
    '音效：開': 'Sound: On',
    '音效：關': 'Sound: Off',
    '切換金幣音效': 'Toggle coin sound',
    '一': '1',
    '二': '2',
    '三': '3',
    '第 01 夜': 'Night 01',
    '步': 'moves',
    '① 第一泉眼': '① First well',
    '② 第二泉眼': '② Second well',
    '③ 第三泉眼': '③ Third well',
    '月泉': 'Moon Spring',
    '請下載後使用瀏覽器開啟 HTML 檔案。雲端硬碟的檔案預覽無法執行此遊戲。': 'Download the game and open the HTML file in a browser. Cloud-drive previews cannot run the game.',
    '↶ 復原': '↶ Undo',
    '重來': 'Restart',
    '提示': 'Hint',
    '下一夜 →': 'Next night →',
    '下一關 →': 'Next level →',
    '提示不扣步，影響星等': 'Hints do not add moves, but affect stars.',
    '提示會影響星等': 'Hints affect stars.',
    '月光花園 · 慢慢想，總會找到路': 'Moonlit Garden · Take your time—the path will appear.',
    '生命補給站': 'Life Station',
    '關閉': 'Close',
    '30 金幣 · 補一命': '30 coins · Restore one life',
    '繼續遊戲／重試': 'Continue / Retry',
    '生命歸零後起算 24 小時補滿五命。補命不重設恢復倒數，重複通關不重複給金幣。生命與倒數目前儲存在此裝置的瀏覽器。': 'When lives reach zero, all five recover after 24 hours. Buying a life does not reset the timer, and replaying a level does not award coins again. Lives and the timer are stored in this device’s browser.',
    '我的錢包': 'My Wallet',
    '首次啟動贈送1,000金幣，僅計一次。第 k 種花每關首次完成給 k×100 金幣，該花第5關除蟲、第8關施肥各再加50。每關只領一次；補命支出會從餘額扣除。': 'Your first launch grants 1,000 coins once. The first completion of each level awards 100 × the flower number; pest control on level 5 and fertilising on level 8 add 50 coins. Each reward can be collected once; restoring a life deducts coins.',
    '月光花譜 · 11 種花型': 'Moonlit Flower Book · 11 flowers',
    '每九次首次通關完成一輪培育。花瓣數、層次、輪廓與色彩各不相同。': 'Every nine first clears complete one cultivation cycle. Each flower has its own petals, layers, silhouette, and colour.',
    '水路棋盤': 'Water-pipe board',
    '底排右起第二格出水，水流送到花床': 'Water exits the second tile from the right on the bottom row and flows to the flower bed.',
    '① 等待水流': '① Waiting for water',
    '② 等待水流': '② Waiting for water',
    '③ 等待水流': '③ Waiting for water',
  };

  const terms = {
    '鈴蘭': 'Lily of the Valley', '玫瑰': 'Rose', '向日葵': 'Sunflower', '鬱金香': 'Tulip',
    '雛菊': 'Daisy', '櫻花': 'Cherry Blossom', '繡球花': 'Hydrangea', '蓮花': 'Lotus',
    '鳶尾': 'Iris', '牽牛花': 'Morning Glory', '百合': 'Lily',
    '種子': 'Seed', '發芽': 'Sprout', '小苗': 'Seedling', '花苞': 'Bud',
    '微開花苞': 'Opening bud', '小開花': 'Small bloom', '半開花': 'Half bloom',
    '大半開花（施肥日）': 'Nearly open (fertiliser day)', '完整開花圖': 'Full bloom',
    '培育完成': 'Cultivation complete', '正在培育': 'Growing now', '尚未培育': 'Not started',
  };

  const replaceTerms = (value) => value.replace(new RegExp(Object.keys(terms).sort((a, b) => b.length - a.length).join('|'), 'g'), (term) => terms[term]);

  function translate(value) {
    if (!english || !value) return value;
    const direct = fixed[value];
    if (direct) return direct;
    let next = replaceTerms(value);
    const patterns = [
      [/^第\s*(\d+)\s*夜\s*·\s*(.+)$/, (_, level, flower) => `Night ${level} · ${replaceTerms(flower)}`],
      [/^第\s*(\d+)\s*夜$/, (_, level) => `Night ${level}`],
      [/^第\s*(\d+)\s*\/\s*9\s*階段：(.+)\s*·\s*本花完成\s*(\d+)\s*\/\s*9\s*關$/, (_, stage, name, complete) => `Stage ${stage} / 9: ${replaceTerms(name)} · ${complete} / 9 complete`],
      [/^(\d[\d,]*) 金幣$/, (_, coins) => `${coins} Coins`],
      [/^(\d+) \/ 5 命$/, (_, lives) => `${lives} / 5 Lives`],
      [/^剩餘 (\d+) 條命$/, (_, lives) => `${lives} lives remaining`],
      [/^(\d+) 步以內$/, (_, moves) => `Within ${moves} moves`],
      [/^(\d+) 步$/, (_, moves) => `${moves} moves`],
      [/^本關首次通關獎勵 (\d+) 金幣$/, (_, coins) => `First-clear reward: ${coins} coins`],
      [/^本關獎勵 (\d+) 金幣已領取$/, (_, coins) => `Reward collected: ${coins} coins`],
      [/^花譜 · 已培育 (\d+) \/ 11$/, (_, count) => `Flower Book · ${count} / 11 cultivated`],
      [/^第 (\d+) 關 · (.+)$/, (_, level, label) => `Level ${level} · ${replaceTerms(label)}`],
      [/^第 (\d+) 種花施肥獎勵 (\d+) 金幣。$/, (_, flower, coins) => `Fertiliser reward for flower ${flower}: ${coins} coins.`],
      [/^本關 (\d+) 金幣已存入錢包。$/, (_, coins) => `${coins} coins have been added to your wallet.`],
      [/^已使用 (\d+) 次提示 · 本局最高一星$/, (_, count) => `${count} hints used · maximum one star this round`],
      [/^最佳紀錄：(★+) · (\d+) 步$/, (_, stars, moves) => `Best: ${stars} · ${moves} moves`],
      [/^尚未完成 · 共 99 關$/, () => 'Not completed · 99 levels total'],
      [/^① 等待水流 ② 等待水流 ③ 等待水流$/, () => '① Waiting for water ② Waiting for water ③ Waiting for water'],
      [/^(.+)・(\d{3})：(.+)$/, (_, flower, number, stage) => `${replaceTerms(flower)} · ${number} — ${replaceTerms(stage)}`],
      [/^第(\d+)列第(\d+)格(?:，第(\d+)泉眼)?，旋轉水道$/, (_, row, column, well) => `Row ${row}, column ${column}${well ? `, well ${well}` : ''}; rotate pipe`],
      [/^① 水流已抵達$/, () => '① Water arrived'], [/^② 水流已抵達$/, () => '② Water arrived'], [/^③ 水流已抵達$/, () => '③ Water arrived'],
      [/^讓月泉依序流過三座泉眼，再向下澆花。$/, () => 'Guide Moon Spring through all three wells in order, then water the flower below.'],
      [/^水已到花朵，但還要依序通過 ① → ② → ③。$/, () => 'Water reached the flower, but it still must pass ① → ② → ③ in order.'],
      [/^泉眼順序不對，請依序通過 ① → ② → ③。$/, () => 'The wells are out of order. Pass ① → ② → ③ in sequence.'],
      [/^✦ (.+)　花園甦醒了。你找到了完整水路！$/, (_, stars) => `✦ ${stars}  The garden awakens—you found the full waterway!`],
      [/^已到最終關$/, () => 'Final level reached'],
      [/^本關先除蟲再施肥：接通右起第二格的出口。$/, () => 'Remove pests first, then fertilise: connect the outlet second from the right.'],
      [/^施肥日：將肥料依序送過三座泉眼，再送入花床。$/, () => 'Fertiliser day: guide fertiliser through the three wells in order, then into the flower bed.'],
      [/^除蟲關：接通辣椒水，依序通過三座泉眼，幫花朵趕走大蟲蟲。$/, () => 'Pest-control level: connect chilli water through the three wells in order to send the big bug away.'],
      [/^請輸入 1～99 的整數關卡。$/, () => 'Enter a whole-number level from 1 to 99.'],
      [/^歡迎來到花園！首次贈送 1,000 金幣已放入錢包。$/, () => 'Welcome to the garden! Your one-time gift of 1,000 coins is in the wallet.'],
    ];
    for (const [pattern, replacement] of patterns) {
      if (pattern.test(next)) return next.replace(pattern, replacement);
    }
    return next;
  }

  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue;
      const trimmed = text.trim();
      if (!trimmed) return;
      const translated = translate(trimmed);
      if (translated !== trimmed) node.nodeValue = text.replace(trimmed, translated);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || /^(SCRIPT|STYLE)$/i.test(node.tagName)) return;
    for (const attribute of ['aria-label', 'title', 'alt', 'placeholder']) {
      if (node.hasAttribute(attribute)) node.setAttribute(attribute, translate(node.getAttribute(attribute)));
    }
    node.childNodes.forEach(translateNode);
  }

  function translateDocument() {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    document.title = english ? 'Garden Plumber | Waterway Puzzle' : '花園水管師｜水路謎題';
    translateNode(document.body);
  }

  function addLanguageControl() {
    const header = document.querySelector('header');
    if (!header) return;
    const control = document.createElement('button');
    control.type = 'button';
    control.id = 'languageSwitch';
    control.className = 'language-switch';
    control.textContent = english ? '繁中' : 'English';
    control.setAttribute('aria-label', english ? 'Switch to Traditional Chinese' : 'Switch to English');
    control.title = control.getAttribute('aria-label');
    control.addEventListener('click', () => {
      localStorage.setItem(storageKey, english ? 'zh-Hant' : 'en');
      window.location.reload();
    });
    header.append(control);
  }

  const style = document.createElement('style');
  style.textContent = `
    .language-switch{margin-left:auto;border:1px solid #9db88e;background:#f4f8ec;color:#315b43;border-radius:999px;padding:.55rem .85rem;font-weight:700;font-size:.8rem;letter-spacing:.03em;box-shadow:0 3px 0 #335a3c18;transition:transform .18s ease,background .18s ease}.language-switch:hover{background:#d9e9d0;transform:translateY(-1px)}.language-switch:focus-visible{outline:3px solid #c2a14d;outline-offset:3px}html[data-language="en"] .brand{letter-spacing:.08em;font-family:Georgia,'Times New Roman',serif;font-size:1.08rem}html[data-language="en"] h1{letter-spacing:.055em;font-family:Georgia,'Times New Roman',serif}html[data-language="en"] .sub{letter-spacing:.08em}@media(max-width:850px){.language-switch{padding:.45rem .7rem;font-size:.75rem}}
  `;
  document.head.append(style);

  translateDocument();
  addLanguageControl();
  const observer = new MutationObserver((mutations) => {
    if (!english) return;
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') translateNode(mutation.target);
      mutation.addedNodes.forEach(translateNode);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
})();
