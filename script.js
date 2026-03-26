// ============================
// Canvas Background - Falling Petals
// ============================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let petals = [];
let animationId;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createPetal() {
  const hueBase = 330 + Math.random() * 40; // pink-ish range
  const lightness = 70 + Math.random() * 20;
  return {
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 40,
    size: 4 + Math.random() * 6,
    speedX: -0.3 + Math.random() * 0.6,
    speedY: 0.4 + Math.random() * 0.8,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.03,
    opacity: 0.15 + Math.random() * 0.25,
    color: `hsla(${hueBase}, 60%, ${lightness}%, `,
    wobblePhase: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.01 + Math.random() * 0.02,
  };
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.opacity;

  // Draw petal shape
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.6, p.size * 0.5, 0, p.size);
  ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.5, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
  ctx.fillStyle = p.color + p.opacity + ')';
  ctx.fill();

  ctx.restore();
}

function updatePetals() {
  for (let i = petals.length - 1; i >= 0; i--) {
    const p = petals[i];
    p.wobblePhase += p.wobbleSpeed;
    p.x += p.speedX + Math.sin(p.wobblePhase) * 0.3;
    p.y += p.speedY;
    p.rotation += p.rotationSpeed;

    if (p.y > canvas.height + 20) {
      petals.splice(i, 1);
    }
  }

  // Add new petals slowly
  if (petals.length < 35 && Math.random() < 0.06) {
    petals.push(createPetal());
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  updatePetals();
  petals.forEach(drawPetal);
  animationId = requestAnimationFrame(animateCanvas);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Seed initial petals
for (let i = 0; i < 15; i++) {
  const p = createPetal();
  p.y = Math.random() * canvas.height;
  petals.push(p);
}
animateCanvas();


// ============================
// Story Data
// ============================
const storyData = {
  // --- NODE 1: Opening ---
  start: {
    text: `開學第一天的清晨，陽光穿過校園裡的櫻花樹，灑下一片粉色的光影。\n\n你抱著課本匆匆趕往教室，轉過一個拐角——\n\n「砰！」\n\n你撞上了一個人，書本散落一地。抬頭一看，一雙明亮的眼睛正看著你，帶著一絲驚訝。\n\n「啊…」對方也愣住了。`,
    choices: [
      { text: '「對不起！都是我跑太快了，讓我幫你撿！」', next: 'apologize' },
      { text: '「你、你沒事吧…？」（害羞地低下頭）', next: 'shy' },
      { text: '伸出手，微笑說：「小心，讓我扶你一下。」', next: 'gentle' },
    ],
    progress: 10,
  },

  // --- NODE 2a: Apologize Path ---
  apologize: {
    text: `你連忙蹲下來幫忙撿書。\n\n對方也笑了笑，蹲下來一起撿：「沒事啦，我也沒在看路。」\n\n你的手不小心碰到了對方的手——兩個人同時縮回，氣氛突然有點微妙。\n\n在撿起最後一本書時，你注意到封面——是你最喜歡的那本小說《星辰與海》。\n\n對方注意到你的目光，眼睛亮了起來：「你認識這本書？」`,
    choices: [
      { text: '「我超喜歡這本的！你也喜歡嗎？」', next: 'book_talk' },
      { text: '「啊，那個…我快遲到了，先走了！」', next: 'rush_class' },
    ],
    progress: 25,
  },

  // --- NODE 2b: Shy Path ---
  shy: {
    text: `你不敢直視對方的眼睛，低頭幫忙把書一本本撿起來。\n\n「謝謝你。」對方溫柔的聲音傳來。\n\n你抬起頭，和對方四目相交——空氣似乎凝固了一瞬間。\n\n對方微微偏頭，嘴角帶著淺笑：「你好可愛呢。」\n\n你的臉瞬間漲紅了。`,
    choices: [
      { text: '「你…你叫什麼名字？」（鼓起勇氣）', next: 'ask_name' },
      { text: '「我、我先走了——！」（轉身就跑）', next: 'run_away' },
    ],
    progress: 25,
  },

  // --- NODE 2c: Gentle Path ---
  gentle: {
    text: `你伸出手，對方遲疑了一下，然後握住了你的手站起來。\n\n指尖傳來的溫度讓你心跳加速了一拍。\n\n「謝謝你，好溫柔喔。」對方笑著說，臉頰微微泛紅。\n\n你注意到對方的膝蓋有點擦傷，紅紅的一小片。\n\n「這裡受傷了…」你指著傷口說。`,
    choices: [
      { text: '「走，我陪你去保健室處理一下吧。」', next: 'health_room' },
      { text: '「看起來不嚴重，我們趕快去上課吧。」', next: 'rush_class' },
    ],
    progress: 25,
  },

  // --- NODE 3a: Book Talk ---
  book_talk: {
    text: `「你也喜歡《星辰與海》！？」對方驚喜地說。\n\n你們站在走廊上，越聊越起勁——從書裡最喜歡的角色，到結局是否該改寫，到各自推薦的書單。\n\n不知不覺間，走廊上的人都走光了。\n\n「叮——」上課鈴響了。\n\n你們互看一眼，同時笑了出來。\n\n「糟了，遲到了！」\n\n但奇怪的是，你一點也不覺得可惜。`,
    choices: [
      { text: '「放學後要不要一起去學校旁的咖啡廳？」', next: 'cafe_date' },
      { text: '「加個 LINE 吧，下次再一起聊！」', next: 'exchange_contact' },
      { text: '「那我們快進教室吧，別遲到太久了。」', next: 'classroom_together' },
    ],
    progress: 45,
  },

  // --- NODE 3b: Ask Name (from shy path) ---
  ask_name: {
    text: `「我叫小晴。」對方眨了眨眼，「你呢？」\n\n你報上了自己的名字，說話的時候聲音還在微微發抖。\n\n小晴歪著頭打量你：「你該不會也是文學系的吧？」\n\n「……是耶！」\n\n「太好了！那我們說不定同班喔。走吧，一起去教室！」\n\n小晴自然地走到你身邊，步伐輕快，像是已經認識很久了一樣。\n\n你的心跳卻比跑百米還快。`,
    choices: [
      { text: '跟著她一起走，偷偷觀察她的側臉', next: 'classroom_together' },
      { text: '「那個…你喜歡看什麼書？」（試著找話題）', next: 'book_talk' },
    ],
    progress: 45,
  },

  // --- NODE 3c: Run Away ---
  run_away: {
    text: `你轉身就跑，一口氣衝進了教室，趴在桌上大口喘氣。\n\n（天啊天啊天啊我剛才在幹嘛！為什麼要逃走啊！）\n\n你懊惱地揪著頭髮。明明那個人看起來那麼好看…\n\n下課後，你魂不守舍地走在走廊上，腦海裡全是那雙明亮的眼睛。\n\n然後——你又看到了那個人。\n\n對方正站在公佈欄前，似乎在找什麼。`,
    choices: [
      { text: '這次鼓起勇氣，走上前打招呼', next: 'courage_greeting' },
      { text: '……還是算了吧（默默走開）', next: 'ending_missed' },
    ],
    progress: 45,
  },

  // --- NODE 3d: Health Room ---
  health_room: {
    text: `保健室裡只有你們兩個人，安靜得能聽見窗外的鳥叫聲。\n\n你小心翼翼地幫對方擦藥，對方偶爾因為藥水的刺痛而皺眉，卻還是忍住沒出聲。\n\n「你是轉學生嗎？」你問。\n\n「嗯。」對方點點頭，語氣裡帶著一點落寞，「剛搬來，一個人都不認識呢。」\n\n你看著對方稍顯落寞的側臉，一股想保護的衝動湧上心頭。`,
    choices: [
      { text: '「那以後我來當你的專屬嚮導吧！」', next: 'cafe_date' },
      { text: '「你可以加入文學社，那裡的人都很好相處。」', next: 'exchange_contact' },
    ],
    progress: 45,
  },

  // --- NODE 3e: Rush to Class ---
  rush_class: {
    text: `你匆匆道別，用衝刺的速度跑進教室，在老師轉身的瞬間滑進座位——安全！\n\n你正在慶幸的時候，教室的門又開了。\n\n走進來的人——是剛才在走廊撞到的那個人。\n\n而且，空著的座位就在你旁邊。\n\n對方看到你，露出一個「又是你」的笑容，然後優雅地坐下。\n\n「看來我們很有緣呢。」對方小聲地說。`,
    choices: [
      { text: '「哈哈，是啊。那我們算認識了吧？」', next: 'exchange_contact' },
      { text: '假裝低頭看筆記，不去回應', next: 'ending_missed' },
    ],
    progress: 45,
  },

  // --- NODE 3f: Courage greeting ---
  courage_greeting: {
    text: `你深吸一口氣，走上前去。\n\n「那個…我是剛才在走廊撞到你的人…對不起，之前跑掉了。」\n\n對方轉過頭，認出了你，眼睛彎成了月牙形：\n\n「啊！是你！我還以為你討厭我呢。」\n\n「才、才不是…」\n\n「那你為什麼跑掉呀？」對方湊近了一步，帶著戲謔的笑。\n\n你的心臟快要跳出喉嚨了。`,
    choices: [
      { text: '「因為…你太好看了，我不知道該說什麼…」', next: 'cafe_date' },
      { text: '「那個…我們可以交個朋友嗎？」', next: 'exchange_contact' },
    ],
    progress: 50,
  },

  // --- NODE 4a: Cafe Date ---
  cafe_date: {
    text: `放學後，你們一起走到校門口那間小咖啡廳。\n\n窗邊的座位剛好空著，夕陽的餘暉灑進來，把一切都染上了溫暖的橘金色。\n\n你們點了各自喜歡的飲料——你是拿鐵，對方是草莓歐蕾。\n\n「你知道嗎？」對方用吸管攪了攪杯子，「今天本來超緊張的，畢竟是新學校嘛。但是遇到你之後，感覺整天都亮了起來。」\n\n說完，對方抬眼看著你，眼裡映著窗外的夕陽。\n\n你的胸口像被什麼輕輕撞了一下。`,
    choices: [
      { text: '「我也覺得…遇見你，是今天最棒的事。」', next: 'ending_love' },
      { text: '「以後我們可以常常這樣嗎？一起放學、一起來這裡。」', next: 'ending_love' },
      { text: '「哈哈謝謝，時間不早了，我該回去了。」', next: 'ending_friend' },
    ],
    progress: 70,
  },

  // --- NODE 4b: Exchange Contact ---
  exchange_contact: {
    text: `你們交換了 LINE，晚上回到家，你盯著手機螢幕猶豫了好久——\n\n要不要傳訊息呢？\n\n「叮。」\n\n手機亮了，竟然是對方先傳來的：\n\n「今天謝謝你～😊 明天見！」\n\n你忍不住笑了出來，打了一段回覆後刪掉，又打了一段，再刪掉。最後傳了一個簡單的：\n\n「明天見！」\n\n之後的日子，你們常常一起吃午餐、一起去圖書館，漸漸變成了大家眼中的「固定組合」。\n\n一個月後的某天，校園裡的櫻花開得正盛…`,
    choices: [
      { text: '在櫻花樹下，鼓起勇氣跟對方告白', next: 'ending_love_sakura' },
      { text: '維持這樣的關係就很好，不要打破平衡', next: 'ending_friend' },
    ],
    progress: 70,
  },

  // --- NODE 4c: Classroom Together ---
  classroom_together: {
    text: `你們一起走進教室，老師看了看你們兩個遲到的人，意味深長地笑了笑。\n\n「看來你們已經認識了？那正好，這學期的分組報告，你們兩個一組吧。」\n\n全班起鬨，你的臉燒得通紅，但偷偷瞄了一眼旁邊——對方看起來，好像也不太討厭這個安排。\n\n之後的每週三下午，你們都會在圖書館一起準備報告。從討論課業到分享日常，你們越來越熟悉彼此。\n\n期中報告結束的那天——`,
    choices: [
      { text: '「報告結束了，但…我不想我們的故事結束。」', next: 'ending_love' },
      { text: '「合作愉快！以後也要當好朋友喔。」', next: 'ending_friend' },
      { text: '鬆了口氣，覺得一切回歸正常就好', next: 'ending_missed' },
    ],
    progress: 70,
  },


  // ============================
  // ENDINGS
  // ============================

  ending_love: {
    isEnding: true,
    endingType: 'love',
    text: `你說完那句話，空氣安靜了大約三秒——三秒，但感覺像過了三年。\n\n然後，對方笑了。\n\n不是客套的笑，是那種眼睛裡有光、嘴角藏不住的笑。\n\n「…我也是。」\n\n對方輕輕握住了你的手。\n\n溫暖的指尖交疊在一起，像是這一天所有的巧合，最終都匯聚成了這個瞬間。\n\n窗外的夕陽染紅了整片天空。\n\n這是你們故事的開始。`,
    endingTitle: '💕 心動的開始',
    endingDescription: '從一次轉角的偶然相遇，到心意相通的溫柔告白。\n\n有些人的出現，就像是命運寫好的劇本——在對的時間，對的地點，遇見了對的人。\n\n你們的校園生活，從今天起變得格外閃耀。',
    endingIcon: '💕',
  },

  ending_love_sakura: {
    isEnding: true,
    endingType: 'love_sakura',
    text: `櫻花瓣像粉色的雪一樣飄落。\n\n你站在樹下，手心全是汗。\n\n「那個…其實我一直想說…」\n\n你深吸一口氣：「從那天在走廊撞到你開始，我就一直…一直很在意你。不只是朋友的那種在意。」\n\n花瓣落在對方的髮絲上，對方沒有說話，只是靜靜地看著你。\n\n然後——然後對方伸手，輕輕幫你撥開了肩膀上的花瓣。\n\n「笨蛋…我也是啊。等你這句話好久了。」\n\n風吹過來，滿天櫻花飄散，你們相視而笑。`,
    endingTitle: '🌸 櫻花樹下的告白',
    endingDescription: '在漫天飛舞的櫻花中，你終於說出了心裡藏了好久的話。\n\n而最幸運的是——對方一直在等你。\n\n這是最浪漫的校園回憶，將被你們永遠記在心底。',
    endingIcon: '🌸',
  },

  ending_friend: {
    isEnding: true,
    endingType: 'friend',
    text: `你們變成了最好的朋友。\n\n每天一起上下學、一起吃便當、一起在圖書館讀到打烊。全班都覺得你們是一對，但你們總是笑著否認。\n\n「我們就是好朋友啊。」\n\n每次說這句話的時候，你都覺得胸口有一點點不一樣的感覺。但你把它藏好了，好好地收在心底。\n\n也許有一天，你會說出來。\n也許不會。\n\n但此刻的友情，真的很好。\n\n——真的。`,
    endingTitle: '🤝 最好的朋友',
    endingDescription: '比戀人更親密，比朋友更特別。\n\n你選擇了守護這份溫暖的友情，把那點心動藏在了日記本裡。\n\n也許有些感情不需要名字，光是在一起就很美好了。',
    endingIcon: '🤝',
  },

  ending_missed: {
    isEnding: true,
    endingType: 'missed',
    text: `日子一天天過去。\n\n你偶爾會在走廊上看到那個人的身影——在和不認識的同學聊天、或是一個人安靜地看書。\n\n每次你都想走上前，卻每次都停下了腳步。\n\n「下次吧。」你對自己說。\n\n但校園很大，下一次卻越來越遠。\n\n學期結束的那天，你在公佈欄看到一張通知：那個人轉學了。\n\n你望著空蕩蕩的走廊，第一次覺得轉角的那聲「砰」，好像是很久很久以前的事了。`,
    endingTitle: '💨 擦肩而過',
    endingDescription: '錯過，是最安靜的遺憾。\n\n如果當時勇敢一點，結局會不一樣嗎？\n沒有人知道答案。但這個故事教會了你——有些人，遇見了就不該猶豫。',
    endingIcon: '💨',
  },
};


// ============================
// Game State
// ============================
let currentNode = null;
let choicesMade = 0;
let storyPath = [];
let typingTimeout = null;


// ============================
// Screen Management
// ============================
function showScreen(screenId) {
  const screens = document.querySelectorAll('.screen');
  const target = document.getElementById(screenId);

  screens.forEach(s => {
    if (s.classList.contains('active')) {
      s.classList.add('fade-out');
      setTimeout(() => {
        s.classList.remove('active', 'fade-out');
      }, 350);
    }
  });

  setTimeout(() => {
    target.classList.add('active');
  }, 360);
}


// ============================
// Start Game
// ============================
function startGame() {
  choicesMade = 0;
  storyPath = [];
  currentNode = 'start';
  showScreen('story-screen');
  setTimeout(() => renderNode(currentNode), 400);
}


// ============================
// Render Story Node
// ============================
function renderNode(nodeId) {
  const node = storyData[nodeId];
  if (!node) return;

  currentNode = nodeId;
  storyPath.push(nodeId);

  // Check if this is an ending
  if (node.isEnding) {
    renderEnding(node);
    return;
  }

  // Update progress bar
  const progressBar = document.getElementById('progress-bar');
  progressBar.style.width = (node.progress || 0) + '%';

  // Clear and type story text
  const storyText = document.getElementById('story-text');
  storyText.innerHTML = '';

  const choicesDiv = document.getElementById('choices');
  choicesDiv.innerHTML = '';

  typeText(storyText, node.text, () => {
    // After typing, show choices
    renderChoices(node.choices, choicesDiv);
  });
}


// ============================
// Typing Animation
// ============================
function typeText(element, text, callback) {
  // Clear any existing typing
  if (typingTimeout) {
    clearTimeout(typingTimeout);
  }

  let index = 0;
  const speed = 25; // ms per character
  element.innerHTML = '';

  function type() {
    if (index < text.length) {
      // Handle newlines
      if (text[index] === '\n') {
        element.innerHTML += '<br>';
      } else {
        element.innerHTML += text[index];
      }
      index++;

      // Add cursor
      const cursor = '<span class="typing-cursor"></span>';
      const withCursor = element.innerHTML + cursor;
      const withoutCursor = element.innerHTML;
      element.innerHTML = withCursor;

      typingTimeout = setTimeout(() => {
        element.innerHTML = withoutCursor;
        type();
      }, speed);
    } else {
      // Remove cursor when done
      element.innerHTML = element.innerHTML.replace(/<span class="typing-cursor"><\/span>/g, '');
      if (callback) callback();
    }

    // Auto scroll
    element.scrollTop = element.scrollHeight;
  }

  // Allow skip on click
  element.onclick = () => {
    if (index < text.length) {
      clearTimeout(typingTimeout);
      element.innerHTML = text.replace(/\n/g, '<br>');
      element.onclick = null;
      index = text.length;
      if (callback) callback();
    }
  };

  type();
}


// ============================
// Render Choices
// ============================
function renderChoices(choices, container) {
  choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `<span class="choice-label">${String.fromCharCode(65 + i)}.</span> ${choice.text}`;
    btn.style.opacity = '0';
    btn.style.transform = 'translateY(12px)';
    btn.onclick = () => makeChoice(choice.next);

    container.appendChild(btn);

    // Stagger animation
    setTimeout(() => {
      btn.style.transition = 'all 0.4s ease';
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    }, 100 + i * 120);
  });
}


// ============================
// Make a Choice
// ============================
function makeChoice(nextNode) {
  choicesMade++;

  // Fade out current content
  const storyText = document.getElementById('story-text');
  const choicesDiv = document.getElementById('choices');

  storyText.style.transition = 'opacity 0.3s ease';
  choicesDiv.style.transition = 'opacity 0.3s ease';
  storyText.style.opacity = '0';
  choicesDiv.style.opacity = '0';

  setTimeout(() => {
    storyText.style.opacity = '1';
    choicesDiv.style.opacity = '1';
    renderNode(nextNode);
  }, 350);
}


// ============================
// Render Ending
// ============================
function renderEnding(node) {
  // First type out the final story text, then transition to ending screen
  const storyText = document.getElementById('story-text');
  const choicesDiv = document.getElementById('choices');
  storyText.innerHTML = '';
  choicesDiv.innerHTML = '';

  // Update progress to 100%
  const progressBar = document.getElementById('progress-bar');
  progressBar.style.width = '100%';

  typeText(storyText, node.text, () => {
    // Show a "See ending" button
    const btn = document.createElement('button');
    btn.className = 'btn btn-primary';
    btn.textContent = '✨ 查看結局';
    btn.style.opacity = '0';
    btn.style.marginTop = '8px';

    btn.onclick = () => {
      showScreen('ending-screen');
      setTimeout(() => {
        displayEnding(node);
      }, 400);
    };

    choicesDiv.appendChild(btn);
    setTimeout(() => {
      btn.style.transition = 'opacity 0.4s ease';
      btn.style.opacity = '1';
    }, 100);
  });
}


// ============================
// Display Ending Screen
// ============================
function displayEnding(node) {
  document.getElementById('ending-icon').textContent = node.endingIcon;
  document.getElementById('ending-title').textContent = node.endingTitle;
  document.getElementById('ending-description').innerHTML = node.endingDescription.replace(/\n/g, '<br>');

  // Stats
  const statsDiv = document.getElementById('ending-stats');
  statsDiv.innerHTML = `
    <div class="stat-item">
      做出的選擇
      <span class="stat-value">${choicesMade} 次</span>
    </div>
    <div class="stat-item">
      經歷的場景
      <span class="stat-value">${storyPath.length} 個</span>
    </div>
    <div class="stat-item">
      結局類型
      <span class="stat-value">${node.endingType === 'love' || node.endingType === 'love_sakura' ? '💕 戀愛' : node.endingType === 'friend' ? '🤝 友情' : '💨 錯過'}</span>
    </div>
  `;
}


// ============================
// Restart
// ============================
function restartGame() {
  choicesMade = 0;
  storyPath = [];
  currentNode = null;

  if (typingTimeout) clearTimeout(typingTimeout);

  showScreen('title-screen');
}
