const verbs = [
{ verb: "Walk", translation: "Andar / Caminhar", past: "Walked" }, //1
{ verb: "Go", translation: "Ir", past: "Went" }, //2
{ verb: "Work", translation: "Trabalhar", past: "Worked" }, //3
{ verb: "Eat", translation: "Comer", past: "Ate" }, //4
{ verb: "Play", translation: "Jogar / Brincar / Tocar", past: "Played" }, //5
{ verb: "See", translation: "Ver", past: "Saw" }, //6
{ verb: "Call", translation: "Chamar / Ligar", past: "Called" }, //7
{ verb: "Do", translation: "Fazer", past: "Did" }, //8
{ verb: "Help", translation: "Ajudar", past: "Helped" }, //9
{ verb: "Have", translation: "Ter", past: "Had" }, //10
{ verb: "Open", translation: "Abrir", past: "Opened" }, //11
{ verb: "Make", translation: "Fazer / Criar", past: "Made" }, //12
{ verb: "Clean", translation: "Limpar", past: "Cleaned" }, //13
{ verb: "Take", translation: "Pegar / Levar", past: "Took" }, //14
{ verb: "Study", translation: "Estudar", past: "Studied" }, //15
{ verb: "Come", translation: "Vir", past: "Came" }, //16
{ verb: "Watch", translation: "Assistir", past: "Watched" }, //17
{ verb: "Get", translation: "Conseguir / Pegar", past: "Got" }, //18
{ verb: "Learn", translation: "Aprender", past: "Learned" }, //19
{ verb: "Buy", translation: "Comprar", past: "Bought" }, //20
{ verb: "Live", translation: "Viver / Morar", past: "Lived" }, //21
{ verb: "Think", translation: "Pensar", past: "Thought" }, //22
{ verb: "Talk", translation: "Falar / Conversar", past: "Talked" }, //23
{ verb: "Bring", translation: "Trazer", past: "Brought" }, //24
{ verb: "Use", translation: "Usar", past: "Used" }, //25
{ verb: "Find", translation: "Encontrar", past: "Found" }, //26
{ verb: "Start", translation: "Começar", past: "Started" }, //27
{ verb: "Feel", translation: "Sentir", past: "Felt" }, //28
{ verb: "Try", translation: "Tentar", past: "Tried" }, //29
{ verb: "Leave", translation: "Sair / Deixar", past: "Left" }, //30
{ verb: "Ask", translation: "Perguntar", past: "Asked" }, //31
{ verb: "Put", translation: "Colocar", past: "Put" }, //32
{ verb: "Need", translation: "Precisar", past: "Needed" }, //33
{ verb: "Keep", translation: "Manter / Guardar", past: "Kept" }, //34
{ verb: "Move", translation: "Mover / Mudar", past: "Moved" }, //35
{ verb: "Let", translation: "Deixar / Permitir", past: "Let" }, //36
{ verb: "Love", translation: "Amar", past: "Loved" }, //37
{ verb: "Begin", translation: "Começar", past: "Began" }, //38
{ verb: "Close", translation: "Fechar", past: "Closed" }, //39
{ verb: "Run", translation: "Correr", past: "Ran" }, //40
{ verb: "Cook", translation: "Cozinhar", past: "Cooked" }, //41
{ verb: "Write", translation: "Escrever", past: "Wrote" }, //42
{ verb: "Read", translation: "Ler", past: "Read" }, //43
{ verb: "Drive", translation: "Dirigir", past: "Drove" }, //44
{ verb: "Rain", translation: "Chover", past: "Rained" }, //45
{ verb: "Speak", translation: "Falar", past: "Spoke" }, //46
{ verb: "Listen", translation: "Ouvir / Escutar", past: "Listened" }, //47
{ verb: "Sleep", translation: "Dormir", past: "Slept" }, //48
{ verb: "Dance", translation: "Dançar", past: "Danced" }, //49
{ verb: "Sit", translation: "Sentar", past: "Sat" }, //50
{ verb: "Stand", translation: "Ficar em pé", past: "Stood" }, //51
{ verb: "Wait", translation: "Esperar", past: "Waited" }, //52
{ verb: "Understand", translation: "Entender", past: "Understood" }, //53
{ verb: "Travel", translation: "Viajar", past: "Traveled" }, //54
{ verb: "Lose", translation: "Perder", past: "Lost" }, //55
{ verb: "Win", translation: "Ganhar / Vencer", past: "Won" }, //56
{ verb: "Fix", translation: "Consertar", past: "Fixed" }, //57
{ verb: "Meet", translation: "Conhecer / Encontrar", past: "Met" }, //58
{ verb: "Help", translation: "Ajudar", past: "Helped" }, //59
{ verb: "Pay", translation: "Pagar", past: "Paid" }, //60
{ verb: "Wash", translation: "Lavar", past: "Washed" }, //61
{ verb: "Break", translation: "Quebrar", past: "Broke" }, //62
{ verb: "Jump", translation: "Pular", past: "Jumped" }, //63
{ verb: "Choose", translation: "Escolher", past: "Chose" }, //64
{ verb: "Smile", translation: "Sorrir", past: "Smiled" }, //65
{ verb: "Build", translation: "Construir", past: "Built" }, //66
{ verb: "Paint", translation: "Pintar", past: "Painted" }, //67
{ verb: "Cut", translation: "Cortar", past: "Cut" }, //68
{ verb: "Sing", translation: "Cantar", past: "Sang" }, //69
{ verb: "Climb", translation: "Escalar / Subir", past: "Climbed" }, //70
{ verb: "Fall", translation: "Cair", past: "Fell" }, //71
{ verb: "Turn", translation: "Virar / Ligar", past: "Turned" }, //72
{ verb: "Send", translation: "Enviar", past: "Sent" }, //73
{ verb: "Plan", translation: "Planejar", past: "Planned" }, //74
{ verb: "Hold", translation: "Segurar", past: "Held" }, //75
{ verb: "Kick", translation: "Chutar", past: "Kicked" }, //76
{ verb: "Grow", translation: "Crescer", past: "Grew" }, //77
{ verb: "Change", translation: "Mudar", past: "Changed" }, //78
{ verb: "Forget", translation: "Esquecer", past: "Forgot" }, //79
{ verb: "Check", translation: "Checar / Verificar", past: "Checked" }, //80
{ verb: "Teach", translation: "Ensinar", past: "Taught" }, //81
{ verb: "Arrive", translation: "Chegar", past: "Arrived" }, //82
{ verb: "Sell", translation: "Vender", past: "Sold" }, //83
{ verb: "Answer", translation: "Responder", past: "Answered" }, //84
{ verb: "Hit", translation: "Bater / Atingir", past: "Hit" }, //85
{ verb: "Save", translation: "Salvar / Economizar", past: "Saved" }, //86
{ verb: "Wear", translation: "Vestir / Usar", past: "Wore" }, //87
{ verb: "Look", translation: "Olhar", past: "Looked" }, //88
{ verb: "Catch", translation: "Pegar / Capturar", past: "Caught" }, //89
{ verb: "Happen", translation: "Acontecer", past: "Happened" }, //90
{ verb: "Fly", translation: "Voar", past: "Flew" }, //91
{ verb: "Believe", translation: "Acreditar", past: "Believed" }, //92
{ verb: "Draw", translation: "Desenhar", past: "Drew" }, //93
{ verb: "Finish", translation: "Terminar", past: "Finished" }, //94
{ verb: "Cost", translation: "Custar", past: "Cost" }, //95
{ verb: "Help", translation: "Ajudar", past: "Helped" }, //96
{ verb: "Shout", translation: "Gritar", past: "Shouted" }, //97
{ verb: "Rise", translation: "Subir / Levantar", past: "Rose" }, //98
{ verb: "Touch", translation: "Tocar", past: "Touched" }, //99
{ verb: "Swim", translation: "Nadar", past: "Swam" }, //100

];

let currentIndex = 0;
let score = 0;
let completedVerbs = []; // Array para armazenar verbos concluídos

const portugueseVerbEl = document.getElementById("portuguese-verb");
const baseVerbEl = document.getElementById("base-verb");
const pastInput = document.getElementById("past-input");
const feedbackEl = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const quizCard = document.getElementById("quiz-card");
const resultsScreen = document.getElementById("results-screen");
const finalScoreEl = document.getElementById("final-score");
const historyListEl = document.getElementById("history-list");

function shuffleVerbs(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Funções de persistência com localStorage
function saveCompletedVerbs() {
  localStorage.setItem('completedVerbs', JSON.stringify(completedVerbs));
}

function loadCompletedVerbs() {
  const saved = localStorage.getItem('completedVerbs');
  if (saved) {
    try {
      completedVerbs = JSON.parse(saved);
      // Recriar o histórico visual
      completedVerbs.forEach(verbObj => {
        addToHistoryVisual(verbObj);
      });
    } catch (e) {
      console.error('Erro ao carregar verbos salvos:', e);
      completedVerbs = [];
    }
  }
}

function resetProgress() {
  if (confirm('Tem certeza que deseja resetar todo o progresso?')) {
    localStorage.removeItem('completedVerbs');
    completedVerbs = [];
    historyListEl.innerHTML = '';
    alert('Progresso resetado com sucesso!');
  }
}

function initQuiz() {
  currentIndex = 0;
  score = 0;
  loadCompletedVerbs(); // Carrega verbos salvos
  shuffleVerbs(verbs); // Embaralha a lista no início
  updateCard();
}

function speak(text, lang = "en-US") {
  if ("speechSynthesis" in window) {
    // Cancela falas anteriores para não acumular
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}

function speakPt(text) {
  speak(text, "pt-BR");
}

function speakBoth(base, past) {
  speak(base);
  setTimeout(() => speak(past), 1000);
}

// Função auxiliar para traduzir o passado em português (evita crash se ptPast sumir)
function getPtPast(verbObj) {
  if (verbObj.ptPast) return verbObj.ptPast.toLowerCase();
  
  const main = verbObj.translation.split(" / ")[0].toLowerCase();
  
  // Mapeamento manual para verbos irregulares comuns caso o usuário mude a lista
  const irregulars = {
    "fazer": "fez", "ir": "foi", "ter": "teve", "vir": "veio", "ser": "foi",
    "ver": "viu", "dar": "deu", "dizer": "disse", "saber": "soube", "trazer": "trouxe"
  };
  
  if (irregulars[main]) return irregulars[main];
  
  if (main.endsWith("ar")) return main.slice(0, -2) + "ou";
  if (main.endsWith("er")) return main.slice(0, -2) + "eu";
  if (main.endsWith("ir")) return main.slice(0, -2) + "iu";
  return main + "u";
}

// Função auxiliar para criar o elemento visual do histórico
function addToHistoryVisual(verbObj) {
  const item = document.createElement("div");
  item.className = "history-item";
  
  const ptPast = getPtPast(verbObj);
  const mainTranslation = verbObj.translation.split(" / ")[0].toLowerCase();

  item.innerHTML = `
        <div class="history-info">
            <div class="history-verbs">
                <span class="base-group" onclick="speak('${verbObj.verb}')" title="Ouvir em Inglês">
                    <span class="base">${verbObj.verb}</span>
                    <i class="icon-mini">🔊</i>
                </span>
                <span class="arrow">→</span>
                <span class="past-group" onclick="speak('${verbObj.past}')" title="Ouvir em Inglês">
                    <span class="past">${verbObj.past}</span>
                    <i class="icon-mini">🔊</i>
                </span>
            </div>
            <div class="history-translation">
                <b>${verbObj.verb}</b> é ${mainTranslation} • <b>${verbObj.past}</b> é ${ptPast}
            </div>
        </div>
    `;

  historyListEl.prepend(item);
}

// Função principal para adicionar ao histórico E salvar
function addToHistory(verbObj) {
  // Verifica se o verbo já não foi adicionado (evita duplicatas)
  const alreadyExists = completedVerbs.some(v => v.verb === verbObj.verb);
  
  if (!alreadyExists) {
    completedVerbs.push(verbObj);
    saveCompletedVerbs(); // Salva no localStorage
  }
  
  addToHistoryVisual(verbObj);
}

function updateCard() {
  const currentVerb = verbs[currentIndex];
  portugueseVerbEl.innerText = currentVerb.translation;
  baseVerbEl.innerText = currentVerb.verb;
  pastInput.value = "";
  pastInput.focus();

  // Update progress
  const progressPercent = (currentIndex / verbs.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
  progressText.innerText = `${currentIndex + 1} / ${verbs.length}`;

  feedbackEl.classList.remove("show", "success", "error");
}

function checkAnswer() {
  const userAnswer = pastInput.value.trim().toLowerCase();
  
  if (!userAnswer) {
    showFeedback(false, "Por favor, digite o verbo antes de verificar.");
    return;
  }

  const currentVerb = verbs[currentIndex];
  const correctAnswer = currentVerb.past.toLowerCase();

  if (userAnswer === correctAnswer) {
    showFeedback(true, "Correto! ✨");
    score++;

    setTimeout(() => {
      addToHistory(currentVerb);
      nextVerb();
    }, 800);
  } else {
    showFeedback(false, `Incorreto. O correto é: ${currentVerb.past}`);
    quizCard.classList.add("shake");

    setTimeout(() => quizCard.classList.remove("shake"), 400);

    setTimeout(() => {
      addToHistory(currentVerb);
      nextVerb();
    }, 1500);
  }
}

function showFeedback(isSuccess, message) {
  feedbackEl.innerText = message;
  feedbackEl.className = "feedback show " + (isSuccess ? "success" : "error");
}

function nextVerb() {
  currentIndex++;

  if (currentIndex < verbs.length) {
    updateCard();
  } else {
    showResults();
  }
}

function showResults() {
  quizCard.classList.add("hidden");
  resultsScreen.classList.remove("hidden");
  progressBar.style.width = "100%";

  const percentage = Math.round((score / verbs.length) * 100);
  finalScoreEl.innerText = `${percentage}%`;

  // Celebration effect if 100%
  if (percentage === 100) {
    document.querySelector(".results h2").innerText = "Excelente! Perfeito! 🏆";
  }
}

submitBtn.addEventListener("click", checkAnswer);

pastInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkAnswer();
  }
});

// Start the quiz
initQuiz();
