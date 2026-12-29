document.addEventListener("DOMContentLoaded", () => {
  const typingParagraphs = [
    "The quick brown fox jumps over the lazy dog near the riverbank while the afternoon sun casts long shadows across the quiet meadow.",
    "Modern web development requires a solid understanding of JavaScript, responsive design, and performance optimization to create smooth user experiences.",
    "Consistent practice is the most reliable way to improve typing speed and accuracy, as muscle memory gradually replaces the need to look at the keyboard.",
    "A small coffee shop on the corner of Fifth Street serves fresh pastries every morning, attracting writers, students, and remote workers from all over town.",
    "Learning to debug code efficiently saves hours of frustration; breaking a complex problem into smaller pieces often reveals the root cause much faster.",
    "Mountain trails offer breathtaking views after a steep climb, reminding hikers that the hardest paths frequently lead to the most rewarding destinations.",
    "Good posture and proper wrist alignment help prevent fatigue during long coding or writing sessions, keeping both comfort and productivity high.",
    "Rain tapped gently against the windowpane as thunder rumbled in the distance, turning a busy Tuesday evening into a calm night for reading.",
    "Version control systems allow teams to collaborate on large software projects without overwriting each other's work or losing track of important changes.",
    "Fresh ingredients make all the difference in simple recipes, where basic herbs, olive oil, and sea salt can turn ordinary vegetables into a memorable meal.",
    "Artificial intelligence tools are transforming how developers write, test, and document software, though human creativity remains essential for great design.",
    "Early morning walks through the city park provide a peaceful start to the day before traffic noise and crowded sidewalks take over the streets.",
    "Mastering keyboard shortcuts can dramatically speed up daily workflows, allowing you to navigate files, edit text, and switch windows without touching a mouse.",
    "Ocean waves crashed steadily against the rocky coastline while seagulls circled overhead, searching for fish in the shallow tide pools below.",
    "Building side projects is one of the best ways to turn theoretical programming knowledge into practical skills that stand out in technical interviews.",
    "Libraries remain quiet sanctuaries for focused study, offering rows of physical books alongside digital archives and comfortable spaces for deep concentration.",
    "Clean, readable code is far more valuable than clever tricks because future developers will spend much more time reading software than writing it.",
    "Autumn winds swept golden leaves across the cobblestone square as street musicians played warm acoustic melodies for passersby bundled in coats.",
    "Setting clear daily goals helps eliminate distractions and keeps momentum steady when working on long-term creative or technical challenges.",
    "Stargazing far away from city lights reveals thousands of distant suns and the faint band of the Milky Way stretching across the night sky.",
  ];

  const typingText = document.getElementById("typing-text");
  const textInput = document.getElementById("input");
  const totalTime = document.getElementById("time");
  const charError = document.getElementById("error");
  const wordsPerMin = document.getElementById("wpm");
  const countPerMin = document.getElementById("cpm");
  const reStartBtn = document.getElementById("restart");

  let timerId = null;
  let timer = Number(totalTime.textContent);
  let charIndex = 0;
  let mistakes = 0;
  let isTyping = false;

  function renderWPM() {
    const timeTaken = (60 - timer) / 60;

    if (timeTaken === 0) return;

    const correctChars = charIndex - mistakes;

    const wpm = Math.round(correctChars / 5 / timeTaken);

    wordsPerMin.textContent = String(wpm);
  }

  function renderCPM() {
    const timeTaken = (60 - timer) / 60;

    if (timeTaken === 0) return;
    const correctChars = charIndex - mistakes;

    const cpm = Math.round(correctChars / timeTaken);

    countPerMin.textContent = String(cpm);
  }

  function initTime() {
    if (timer > 0) {
      timer--;
      totalTime.textContent = String(timer);
      renderWPM();
      renderCPM();
    } else {
      clearInterval(timerId);
    }
  }

  function renderTypingParagraphs(paragraphs) {
    if (!paragraphs) return;
    let paraIndex = Math.floor(Math.random() * typingParagraphs.length);
    typingText.innerHTML = "";
    for (const char of typingParagraphs[paraIndex]) {
      typingText.innerHTML += `<span>${char}</span>`;
    }

    typingText.querySelector("span").classList.add("active-char");
  }

  renderTypingParagraphs(typingParagraphs);

  function initTyping() {
    const characters = typingText.querySelectorAll("span");
    const typedChar = textInput.value.charAt(charIndex);
    if (charIndex < characters.length && timer > 0) {
      if (!isTyping) {
        timerId = setInterval(initTime, 1000);
        isTyping = true;
      }

      if (characters[charIndex].textContent === typedChar) {
        characters[charIndex].classList.add("correct");
      } else {
        mistakes++;
        characters[charIndex].classList.add("incorrect");
      }
      charIndex++;
      if (charIndex < characters.length) {
        characters[charIndex].classList.add("active-char");
      }
      charError.textContent = String(mistakes);
    }
  }

  function restart() {
    clearInterval(timerId); 
    charError.textContent = 0; 
    wordsPerMin.textContent = 0;
    countPerMin.textContent = 0;
    renderTypingParagraphs(typingParagraphs);
    totalTime.textContent = String(60); 
  }

  textInput.addEventListener("input", initTyping);
  typingText.addEventListener("click", () => {
    textInput.focus();
  });
  document.addEventListener("keydown", () => {
    textInput.focus();
  });
  reStartBtn.addEventListener("click", restart);
});
