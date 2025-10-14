// ============================================
// 🎮 JUEGO DE MEMORIA - PRÁCTICA DE JAVASCRIPT
// ============================================
// PASO 1: DECLARAR VARIABLES GLOBALES
// ============================================
// 1.1 Array con 8 emojis diferentes para las cartas
const emojis = ['🎃','👻','🕷️','🧙‍♀️','🦇','💀','🍬','🕸️'];

// 1.2 Variables de estado del juego
let cards = []; // Array que contendrá todas las cartas (objetos)
let flippedCards = []; // Array para las cartas volteadas (máximo 2)
let matchedPairs = 0; // Contador de pares encontrados
let moves = 0; // Contador de movimientos
let canFlip = true; // Bandera para controlar si se pueden voltear cartas

// Sonidos
const flipSound = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");
const matchSound = new Audio("https://actions.google.com/sounds/v1/cartoon/concussive_hit_guitar_boing.ogg");
const winSound = new Audio("https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg");


// PASO 2: FUNCIÓN PRINCIPAL - INICIALIZAR EL JUEGO
function initGame() {
  // 2.1 Crear el contenedor principal (#game-container)
  const gameContainer = document.createElement('div');
  gameContainer.id = 'game-container';
  document.body.appendChild(gameContainer);

  // 2.2 Llamar a las funciones para crear cada parte
  createHeader(gameContainer);
  createGameBoard(gameContainer);
  createButtons(gameContainer);
  createModal();

  // 2.3 Iniciar el juego
  startNewGame();
}

// PASO 3: CREAR EL HEADER CON TÍTULO Y ESTADÍSTICAS
function createHeader(container) {
  // 3.1 Crear div con clase 'game-header'
  const header = document.createElement('div');
  header.className = 'game-header';

  // 3.2 Crear h1 con el título '🧠 Juego de Memoria'
  const title = document.createElement('h1');
  title.textContent = '🧠 Juego de Memoria';

  // 3.3 Crear div de estadísticas con clase 'stats'
  const stats = document.createElement('div');
  stats.className = 'stats';
  stats.innerHTML = `
    <div class="stat-item">Movimientos: <span id="moves">0</span></div>
    <div class="stat-item">Pares: <span id="pairs">0/${emojis.length}</span></div>
  `;

  // 3.4 Agregar todo al header y el header al container
  header.appendChild(title);
  header.appendChild(stats);
  container.appendChild(header);
}

// PASO 4: CREAR EL TABLERO DE JUEGO
function createGameBoard(container) {
  // 4.1 Crear div con clase 'game-board' e id 'game-board'
  const board = document.createElement('div');
  board.className = 'game-board';
  board.id = 'game-board';

  // 4.2 Agregar el tablero al container
  container.appendChild(board);
}

// PASO 5: CREAR BOTONES DE CONTROL
function createButtons(container) {
  // 5.1 Crear div con clase 'buttons'
  const buttonsDiv = document.createElement('div');
  buttonsDiv.className = 'buttons';

  // 5.2 Crear botón de reiniciar
  const resetBtn = document.createElement('button');
  resetBtn.textContent = '🔄 Reiniciar';
  resetBtn.addEventListener('click', startNewGame);

  // 5.3 Agregar botón al div y el div al container
  buttonsDiv.appendChild(resetBtn);
  container.appendChild(buttonsDiv);
}

// PASO 6: CREAR MODAL DE VICTORIA
function createModal() {
  // 6.1 Crear div con clase 'modal' e id 'victory-modal'
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'victory-modal';

  // 6.2 Crear div con clase 'modal-content'
  const modalContent = document.createElement('div');
  modalContent.className = 'modal-content';
  modalContent.innerHTML = `
    <h2>🎉 ¡Felicidades!</h2>
    <p>Has completado el juego</p>
    <p id="final-moves"></p>
  `;

  // Botones dentro del modal
  const btnsWrap = document.createElement('div');
  btnsWrap.style.marginTop = '20px';
  btnsWrap.style.display = 'flex';
  btnsWrap.style.justifyContent = 'center';
  btnsWrap.style.gap = '10px';

  const closeBtn = document.createElement('button');
  closeBtn.textContent = 'Cerrar';
  closeBtn.addEventListener('click', closeModal);

  const playAgainBtn = document.createElement('button');
  playAgainBtn.textContent = 'Jugar de nuevo';
  playAgainBtn.addEventListener('click', () => {
    closeModal();
    startNewGame();
  });

  btnsWrap.appendChild(closeBtn);
  btnsWrap.appendChild(playAgainBtn);
  modalContent.appendChild(btnsWrap);

  // 6.3 Agregar modal-content al modal
  modal.appendChild(modalContent);

  // 6.4 Agregar modal al body
  document.body.appendChild(modal);
}

// PASO 7: INICIAR NUEVO JUEGO
function startNewGame() {
  // 7.1 Resetear todas las variables a su estado inicial
  moves = 0;
  matchedPairs = 0;
  flippedCards = [];
  canFlip = true;

  // 7.2 Actualizar las estadísticas en pantalla
  updateStats();

  // 7.3 Crear el array de cartas
  cards = createCards();

  // 7.4 Mezclar las cartas
  shuffleCards(cards);

  // 7.5 Renderizar el tablero
  renderBoard();
}

// PASO 8: CREAR ARRAY DE CARTAS
function createCards() {
  // 8.1 Duplicar el array de emojis para crear pares
  const doubled = [...emojis, ...emojis];

  // 8.2 Crear un array de objetos carta
  const created = doubled.map((emoji, index) => {
    return {
      id: `${index}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
      emoji,
      flipped: false,
      matched: false
    };
  });

  return created;
}

// PASO 9: MEZCLAR CARTAS (Algoritmo de Fisher-Yates)
function shuffleCards(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// PASO 10: RENDERIZAR EL TABLERO
function renderBoard() {
  // 10.1 Obtener el elemento del tablero
  const board = document.getElementById('game-board');

  // 10.2 Limpiar el tablero (innerHTML = '')
  board.innerHTML = '';

  // 10.3 Para cada carta en el array cards:
  cards.forEach(card => {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    cardEl.setAttribute('data-id', card.id);

    // Si la carta está volteada o emparejada, mostrar emoji
    if (card.flipped || card.matched) {
      cardEl.classList.add('flipped');
      if (card.matched) cardEl.classList.add('matched');
      cardEl.textContent = card.emoji;
    } else {
      cardEl.textContent = ''; // oculto
      cardEl.classList.remove('flipped', 'matched');
    }

    // Agregar event listener de click que llame a flipCard(card.id)
    cardEl.addEventListener('click', () => {
      flipCard(card.id);
    });

    // Agregar la carta al tablero
    board.appendChild(cardEl);
  });
}

// PASO 11: VOLTEAR UNA CARTA
function flipCard(cardId) {
  // 11.1 VALIDACIONES (return si alguna es verdadera)
  if (!canFlip) return;
  if (flippedCards.length === 2) return;

  const card = cards.find(c => c.id === cardId);
  if (!card) return;
  if (card.flipped || card.matched) return;

  // 11.3 Voltear la carta
  card.flipped = true;
  flippedCards.push(card);

  // Agregar clase 'flipped' al elemento HTML y mostrar emoji
  const el = document.querySelector(`[data-id="${card.id}"]`);
  if (el) {
    el.classList.add('flipped');
    el.textContent = card.emoji;
  }

  // 11.4 Si hay 2 cartas volteadas:
  if (flippedCards.length === 2) {
    moves++;
    updateStats();
    checkMatch();
  }
}

// PASO 12: VERIFICAR SI HAY COINCIDENCIA
function checkMatch() {
  canFlip = false;
  const [card1, card2] = flippedCards;

  // 12.1 Si los emojis coinciden:
  if (card1.emoji === card2.emoji) {
    // Esperar 500ms y luego marcar match
    setTimeout(() => {
      card1.matched = true;
      card2.matched = true;

      const el1 = document.querySelector(`[data-id="${card1.id}"]`);
      const el2 = document.querySelector(`[data-id="${card2.id}"]`);

      if (el1) {
        el1.classList.add('matched');
        el1.classList.remove('flipped');
        el1.textContent = card1.emoji;
      }
      if (el2) {
        el2.classList.add('matched');
        el2.classList.remove('flipped');
        el2.textContent = card2.emoji;
      }

      matchedPairs++;
      flippedCards = [];
      updateStats();
      canFlip = true;

      // Si todos los pares están encontrados, mostrar victoria
      if (matchedPairs === emojis.length) {
        setTimeout(showVictory, 500);
      }
    }, 500);
  } else {
    // 12.2 Si NO coinciden:
    setTimeout(() => {
      card1.flipped = false;
      card2.flipped = false;

      const el1 = document.querySelector(`[data-id="${card1.id}"]`);
      const el2 = document.querySelector(`[data-id="${card2.id}"]`);

      if (el1) {
        el1.classList.remove('flipped');
        el1.textContent = '';
      }
      if (el2) {
        el2.classList.remove('flipped');
        el2.textContent = '';
      }

      flippedCards = [];
      canFlip = true;
    }, 1000);
  }
}

// PASO 13: ACTUALIZAR ESTADÍSTICAS
function updateStats() {
  // 13.1 Actualizar el texto de #moves con el valor de moves
  const movesEl = document.getElementById('moves');
  if (movesEl) movesEl.textContent = moves.toString();

  // 13.2 Actualizar el texto de #pairs con matchedPairs/emojis.length
  const pairsEl = document.getElementById('pairs');
  if (pairsEl) pairsEl.textContent = `${matchedPairs}/${emojis.length}`;
}

// PASO 14: MOSTRAR MODAL DE VICTORIA
function showVictory() {
  // 14.1 Obtener el modal
  const modal = document.getElementById('victory-modal');
  if (!modal) return;

  // 14.2 Actualizar el texto de #final-moves
  const finalMoves = document.getElementById('final-moves');
  if (finalMoves) finalMoves.textContent = `Lo completaste en ${moves} movimientos`;

  // 14.3 Agregar clase 'show' al modal
  modal.classList.add('show');
}

// PASO 15: CERRAR MODAL
function closeModal() {
  const modal = document.getElementById('victory-modal');
  if (modal) modal.classList.remove('show');
}

// PASO 16: INICIAR EL JUEGO AL CARGAR LA PÁGINA
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGame);
} else {
  initGame();
}
