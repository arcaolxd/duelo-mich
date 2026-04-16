// --- Datos de Cartas (Embebido para evitar errores CORS locales) ---
const cardDatabase = {
    "AM_009": { "id": "AM_009", "name": "PATRONO VELADO", "atk": "1100", "type": "Monster", "def": "1120", "img": "assets/img/equipo_alfonso/AM_009.png", "desc": "N/A" },
    "AM_021": { "id": "AM_021", "name": "BOTARGA DE ALFONZO MARTINEZ ", "atk": "300", "type": "Monster", "def": "300", "img": "assets/img/equipo_alfonso/AM_021.png", "desc": "N/A" },
    "GM_020": { "id": "GM_020", "name": "GABY MOLINA GOBERNADORA ", "atk": "1000", "type": "Monster", "def": "100", "img": "assets/img/equipo_gaby/GM_020.png", "desc": "CARTA 1/5 PARA LA VICTORIA IRREVERSIBLE EN LAS URNAS" },
    "AM_026": { "id": "AM_026", "name": "ALFONZO TRÁNSITO ", "atk": "500", "type": "Monster", "def": "0", "img": "assets/img/equipo_alfonso/AM_026.png", "desc": "N/A" },
    "GM_005": { "id": "GM_005", "name": "BRIGADA TERRITORIAL DE AVANZADA", "atk": "1900", "type": "Monster", "def": "1200", "img": "assets/img/equipo_gaby/GM_005.png", "desc": "N/A" },
    "GM_015": { "id": "GM_015", "name": "IMPUGNACIÓN", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_015.png", "desc": "IMPIDE QUE UN ANIMAL POLÍTICO ATAQUE." },
    "AM_030": { "id": "AM_030", "name": "ALFONZO O.R.S. ", "atk": "600", "type": "Monster", "def": "10", "img": "assets/img/equipo_alfonso/AM_030.png", "desc": "N/A" },
    "GM_014": { "id": "GM_014", "name": "LLAMADO DE LA LIDEREZA MORAL", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_014.png", "desc": "RENACE UN ANIMAL POLÍTICO POR UN TURNO." },
    "AM_032": { "id": "AM_032", "name": "BINOMIO DRON INGENIERO", "atk": "1700", "type": "Monster", "def": "1200", "img": "assets/img/equipo_alfonso/AM_032.png", "desc": "N/A" },
    "GM_022": { "id": "GM_022", "name": "LUIS NAVARRO", "atk": "2300", "type": "Monster", "def": "2100", "img": "assets/img/equipo_gaby/GM_022.png", "desc": "SI SOBREVIVE EN DEFENSA, ROBA 1 CARTA ADICIONAL EN TU TURNO." },
    "GM_007": { "id": "GM_007", "name": "REGENERACIÓN", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_007.png", "desc": "RENACE UNA CARTA QUE HAYA SIDO DESTRUIDA" },
    "AM_010": { "id": "AM_010", "name": "PATROCINIO DE LA FLOTILLA", "atk": "600", "type": "Monster", "def": "620", "img": "assets/img/equipo_alfonso/AM_010.png", "desc": "N/A" },
    "AM_027": { "id": "AM_027", "name": "ALFONZO TRÁNSITO ", "atk": "500", "type": "Monster", "def": "0", "img": "assets/img/equipo_alfonso/AM_027.png", "desc": "N/A" },
    "GM_011": { "id": "GM_011", "name": "efécto búmerang", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_011.png", "desc": "EFÉCTO BÚMERANG: SI ES ATACADO, EL DAÑO DEL ATAQUE RECAE EN EL ATACANTE." },
    "AM_011": { "id": "AM_011", "name": "ESPECTACULARES ANÓNIMOS ", "atk": "500", "type": "Monster", "def": "520", "img": "assets/img/equipo_alfonso/AM_011.png", "desc": "N/A" },
    "GM_023": { "id": "GM_023", "name": "JOSE ALFREDO FLORES ", "atk": "2800", "type": "Monster", "def": "2500", "img": "assets/img/equipo_gaby/GM_023.png", "desc": "MAGISTRADO DE DISCIPLINA JUDICIAL: TODOS LOS EFECTOS, CARTAS MÁGICAS Y TRAMPAS DEL ADVERSARIO QUEDAN NULAS MIENTRAS ESTÉ EN EL TERRITORIO." },
    "AM_008": { "id": "AM_008", "name": "OPERADOR DE GUERRA SUCIA", "atk": "400", "type": "Monster", "def": "1200", "img": "assets/img/equipo_alfonso/AM_008.png", "desc": "RESTA 206 VF A LA CARTA QUE ATACÓ." },
    "GM_003": { "id": "GM_003", "name": "DECRETO DEL GOBERNADOR", "atk": "500", "type": "Monster", "def": "500", "img": "assets/img/equipo_gaby/GM_003.png", "desc": "TODOS LOS ANIMALES POLÍTICOS OBTIENEN +500 VF Y +500 VC." },
    "AM_031": { "id": "AM_031", "name": "BINOMIO DRON INGENIERO", "atk": "1700", "type": "Monster", "def": "1200", "img": "assets/img/equipo_alfonso/AM_031.png", "desc": "N/A" },
    "AM_006": { "id": "AM_006", "name": "TRÁNSITO MUNICIPAL ", "atk": "1400", "type": "Monster", "def": "1400", "img": "assets/img/equipo_alfonso/AM_006.png", "desc": "N/A" },
    "AM_029": { "id": "AM_029", "name": "ALFONZO O.R.S. ", "atk": "600", "type": "Monster", "def": "10", "img": "assets/img/equipo_alfonso/AM_029.png", "desc": "N/A" },
    "AM_023": { "id": "AM_023", "name": "BOTARGA DE ALFONZO MARTINEZ ", "atk": "300", "type": "Monster", "def": "300", "img": "assets/img/equipo_alfonso/AM_023.png", "desc": "N/A" },
    "GM_024": { "id": "GM_024", "name": "SERGIO ESTEBAN RODRIGUEZ HERRERA", "atk": "2700", "type": "Monster", "def": "2010", "img": "assets/img/equipo_gaby/GM_024.png", "desc": "TODAS LAS CARTAS DE OPERADOR TERRITORIAL GANAN +1000 DE VF Y +1300 VC." },
    "GM_002": { "id": "GM_002", "name": "DECRETO DEL GOBERNADOR", "atk": "500", "type": "Monster", "def": "500", "img": "assets/img/equipo_gaby/GM_002.png", "desc": "TODOS LOS ANIMALES POLÍTICOS OBTIENEN +500 VF Y +500 VC." },
    "AM_019": { "id": "AM_019", "name": "ALFONZO MARTINEZ (ALCALDE)", "atk": "2800", "type": "Monster", "def": "2400", "img": "assets/img/equipo_alfonso/AM_019.png", "desc": "PUEDE SACRIFICAR CARTAS GENÉRICAS PARA EVITAR SER DESTRUÍDO." },
    "GM_017": { "id": "GM_017", "name": "SECUNDARIA", "atk": "200", "type": "Monster", "def": "300", "img": "assets/img/equipo_gaby/GM_017.png", "desc": "CARTA 1/5 PARA LA VICTORIA IRREVERSIBLE EN LAS URNAS" },
    "AM_007": { "id": "AM_007", "name": "TRÁNSITO MUNICIPAL ", "atk": "1400", "type": "Monster", "def": "1400", "img": "assets/img/equipo_alfonso/AM_007.png", "desc": "N/A" },
    "AM_014": { "id": "AM_014", "name": "COOPERACHA", "atk": "200", "type": "Monster", "def": "220", "img": "assets/img/equipo_alfonso/AM_014.png", "desc": "N/A" },
    "GM_025": { "id": "GM_025", "name": "GABY MOLINA SECRETARIA MARAVILLA D ELA EDUCACIÓN ", "atk": "3500", "type": "Monster", "def": "3250", "img": "assets/img/equipo_gaby/GM_025.png", "desc": "GABY MOLINA SECRETARIA MARAVILLA DE LA EDUCACIÓN: TODAS LAS COMUNIDADES ESCOLARES AUMENTAN SUS VC EN +700. TODAS LAS CARTAS TIPO ANIMAL POLÍTICO PIERDEN SUS EFECTOS EL PRIMER TURNO." },
    "GM_008": { "id": "GM_008", "name": "BODEGAS DE DESPENSAS FILTRADAS", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_008.png", "desc": "REDUCE 300 VOTOS DE CASTIGO DE TODOS LOS ANIMALES POLÍTICOS DEL ADVERSARIO." },
    "GM_010": { "id": "GM_010", "name": "ACCESO A UNA VIDA LIBRE DE VIOLENCIA", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_010.png", "desc": "BLOQUEA CUALQUIER ATAQUE 3 TURNOS." },
    "GM_016": { "id": "GM_016", "name": "PRIMARIA", "atk": "200", "type": "Monster", "def": "300", "img": "assets/img/equipo_gaby/GM_016.png", "desc": "CARTA 1/5 PARA LA VICTORIA IRREVERSIBLE EN LAS URNAS" },
    "AM_004": { "id": "AM_004", "name": "TAMAL ENVUELTO", "atk": "0", "type": "Monster", "def": "2200", "img": "assets/img/equipo_alfonso/AM_004.png", "desc": "N/A" },
    "AM_001": { "id": "AM_001", "name": "TERESITA HERRERA", "atk": "900", "type": "Monster", "def": "800", "img": "assets/img/equipo_alfonso/AM_001.png", "desc": "N/A" },
    "AM_018": { "id": "AM_018", "name": "SIMPATIZANTE DE A PIÉ", "atk": "100", "type": "Monster", "def": "120", "img": "assets/img/equipo_alfonso/AM_018.png", "desc": "N/A" },
    "AM_024": { "id": "AM_024", "name": "BOTARGA DE ALFONZO MARTINEZ ", "atk": "300", "type": "Monster", "def": "300", "img": "assets/img/equipo_alfonso/AM_024.png", "desc": "N/A" },
    "GM_006": { "id": "GM_006", "name": "JUNTOS HAREMOS HISTORIA", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_006.png", "desc": "CAMBIA LA FUERZA DE DOS ANIMALES POLÍTICOS." },
    "AM_017": { "id": "AM_017", "name": "SIMPATIZANTE DE A PIÉ", "atk": "100", "type": "Monster", "def": "120", "img": "assets/img/equipo_alfonso/AM_017.png", "desc": "N/A" },
    "GM_013": { "id": "GM_013", "name": "LLAMADO DEL LIDER MORAL", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_013.png", "desc": "RENACE UN ANIMAL POLÍTICO POR UN TURNO." },
    "AM_012": { "id": "AM_012", "name": "CENA DE RECAUDACIÓN SOLIDARIA ", "atk": "25", "type": "Monster", "def": "5", "img": "assets/img/equipo_alfonso/AM_012.png", "desc": "N/A" },
    "AM_002": { "id": "AM_002", "name": "BURÓCRATA", "atk": "200", "type": "Monster", "def": "2000", "img": "assets/img/equipo_alfonso/AM_002.png", "desc": "PUEDE PAUSAR EL ATAQUE DEL OPONENTE UN TURNO." },
    "GM_021": { "id": "GM_021", "name": "RAÚL MORÓN", "atk": "2800", "type": "Monster", "def": "2000", "img": "assets/img/equipo_gaby/GM_021.png", "desc": "GANA +300 VF SI ATACA DIRECTAMENTE A LA VIEJA CLASE POLÍTICA." },
    "AM_015": { "id": "AM_015", "name": "SIMPATIZANTE DE A PIÉ", "atk": "100", "type": "Monster", "def": "120", "img": "assets/img/equipo_alfonso/AM_015.png", "desc": "N/A" },
    "GM_012": { "id": "GM_012", "name": "JUICIO POLÍTICO", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_012.png", "desc": "DESTRUYE TODAS LAS CARTAS EN EL TERRENO DE JUEGO." },
    "AM_013": { "id": "AM_013", "name": "SIMPATIZANTE DE A PIÉ", "atk": "110", "type": "Monster", "def": "130", "img": "assets/img/equipo_alfonso/AM_013.png", "desc": "N/A" },
    "GM_004": { "id": "GM_004", "name": "GABY MOLINA, PERIODISTA DE PLUMA FEMINISSTA", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_004.png", "desc": "NEUTRALIZA TODAS LAS CARTAS EFECTO EN EL TERRENO DE JUEGO." },
    "AM_003": { "id": "AM_003", "name": "CONSULTOR DE LUJO", "atk": "0", "type": "Monster", "def": "1600", "img": "assets/img/equipo_alfonso/AM_003.png", "desc": "N/A" },
    "AM_025": { "id": "AM_025", "name": "BOTARGA DE ALFONZO MARTINEZ ", "atk": "300", "type": "Monster", "def": "300", "img": "assets/img/equipo_alfonso/AM_025.png", "desc": "N/A" },
    "GM_009": { "id": "GM_009", "name": "AUDITORIA", "atk": "MÁGICA", "type": "Spell", "def": "MÁGICA", "img": "assets/img/equipo_gaby/GM_009.png", "desc": "TODAS LAS CARTAS MÁGICAS, TRAMPA O EFECTO DEL RIVAL EN EL TERRENO SE ANULAN." },
    "AM_028": { "id": "AM_028", "name": "ALFONZO O.R.S. ", "atk": "600", "type": "Monster", "def": "10", "img": "assets/img/equipo_alfonso/AM_028.png", "desc": "N/A" },
    "GM_001": { "id": "GM_001", "name": "MUNDIALITO ESCOLAR", "atk": "200", "type": "Monster", "def": "700", "img": "assets/img/equipo_gaby/GM_001.png", "desc": "PUEDES SACRIFICAR ESTA CARTA PARA CONVOCAR DIRECTAMENTE UNA DE GABY MOLINA" },
    "AM_022": { "id": "AM_022", "name": "BOTARGA DE ALFONZO MARTINEZ ", "atk": "300", "type": "Monster", "def": "300", "img": "assets/img/equipo_alfonso/AM_022.png", "desc": "N/A" },
    "GM_019": { "id": "GM_019", "name": "UNIVERSIDAD", "atk": "200", "type": "Monster", "def": "0", "img": "assets/img/equipo_gaby/GM_019.png", "desc": "CARTA 1/5 PARA LA VICTORIA IRREVERSIBLE EN LAS URNAS" },
    "AM_005": { "id": "AM_005", "name": "TRÁNSITO MUNICIPAL ", "atk": "1400", "type": "Monster", "def": "1400", "img": "assets/img/equipo_alfonso/AM_005.png", "desc": "N/A" },
    "AM_020": { "id": "AM_020", "name": "ALMA GONZÁLEZ", "atk": "700", "type": "Monster", "def": "600", "img": "assets/img/equipo_alfonso/AM_020.png", "desc": "N/A" },
    "AM_016": { "id": "AM_016", "name": "SIMPATIZANTE DE A PIÉ", "atk": "100", "type": "Monster", "def": "120", "img": "assets/img/equipo_alfonso/AM_016.png", "desc": "N/A" },
    "GM_018": { "id": "GM_018", "name": "PREPARATORIAS", "atk": "200", "type": "Monster", "def": "300", "img": "assets/img/equipo_gaby/GM_018.png", "desc": "CARTA 1/5 PARA LA VICTORIA IRREVERSIBLE EN LAS URNAS" }
};

// --- Estado Global ---
let gameState = {
    difficulty: 'easy',
    playerTeam: null,
    playerBases: 8000,
    opponentBases: 8000,
    playerHand: [],
    opponentHand: [],
    playerField: [null, null, null, null, null],
    opponentField: [null, null, null, null, null],
    playerDeck: [],
    opponentDeck: [],
    turn: 'player',
    turnCount: 1,
    hasMoved: false,
    introStarted: false,
    isMuted: false,
    pendingHandIndex: null, // Índice de carta en mano esperando confirmación de modo
    attackerIndex: null,    // Índice de carta en campo seleccionada para atacar
    activeActionIndex: null, // Índice de carta en campo sobre la que se está actuando
    unlockedCards: [],       // IDs de cartas desbloqueadas en la galería
    playerGraveyard: [],
    opponentGraveyard: [],
    // Contadores de efectos globales
    playerAttackBlockedUntil: 0,
    opponentAttackBlockedUntil: 0,
    isFirstTurnEffectsSuppressed: false, // Para GM_25
    activePermanentEffects: [] // IDs de cartas cuyos efectos ya son permanentes para el resto de la partida
};

function saveCollection() {
    localStorage.setItem('duelo_mich_collection', JSON.stringify(gameState.unlockedCards));
}

function loadCollection() {
    const saved = localStorage.getItem('duelo_mich_collection');
    if (saved) {
        gameState.unlockedCards = JSON.parse(saved);
    }
}

const spellEffects = {
    "GM_012": (index) => { // JUICIO POLÍTICO
        gameState.playerField.forEach(s => { if(s) moveToGraveyard(s.card, 'player'); });
        gameState.opponentField.forEach(s => { if(s) moveToGraveyard(s.card, 'opponent'); });
        gameState.playerField.fill(null);
        gameState.opponentField.fill(null);
        notify("¡JUICIO POLÍTICO! El territorio ha sido vaciado por completo.");
    },
    "GM_007": (index) => { // REGENERACIÓN
        pickFromGraveyard('player', (gyIndex) => {
            const card = gameState.playerGraveyard.splice(gyIndex, 1)[0];
            gameState.playerHand.push(card);
            notify(`¡REGENERACIÓN! ${card.name} vuelve a tu mano.`);
            updateUI();
        });
    },
    "GM_013": (index) => { // LLAMADO DEL LIDER MORAL
        pickFromGraveyard('player', (gyIndex) => {
            const card = gameState.playerGraveyard.splice(gyIndex, 1)[0];
            const emptySlot = gameState.playerField.findIndex(s => s === null);
            if (emptySlot !== -1) {
                gameState.playerField[emptySlot] = {
                    card: card,
                    mode: 'attack',
                    visibility: 'open',
                    hasAttacked: false,
                    expiresAt: gameState.turnCount + 1
                };
                notify(`¡LLAMADO DEL LIDER MORAL! ${card.name} vuelve al campo por un turno.`);
                updateUI();
            } else {
                gameState.playerGraveyard.push(card); // Devolver si no hay espacio
                notify("No hay espacio en el territorio.");
            }
        });
    },
    "GM_014": (index) => { // LLAMADO DE LA LIDEREZA MORAL
        pickFromGraveyard('player', (gyIndex) => {
            const card = gameState.playerGraveyard.splice(gyIndex, 1)[0];
            const emptySlot = gameState.playerField.findIndex(s => s === null);
            if (emptySlot !== -1) {
                gameState.playerField[emptySlot] = {
                    card: card,
                    mode: 'attack',
                    visibility: 'open',
                    hasAttacked: false,
                    expiresAt: gameState.turnCount + 1
                };
                notify(`¡LLAMADO DE LA LIDEREZA MORAL! ${card.name} vuelve al campo por un turno.`);
                updateUI();
            } else {
                gameState.playerGraveyard.push(card);
                notify("No hay espacio en el territorio.");
            }
        });
    },

    "GM_015": (index) => { // IMPUGNACIÓN
        startTargeting('enemy', (targetSide, targetIdx) => {
            const target = gameState.opponentField[targetIdx];
            if (target) {
                target.hasAttacked = true; // "Bloqueado" por este turno
                notify(`¡IMPUGNACIÓN! ${target.card.name} no podrá atacar este turno.`);
            }
        });
    },
    "GM_06": (index) => { // JUNTOS HAREMOS HISTORIA
        notify("Selecciona el primer animal político para el intercambio.");
        startTargeting('all', (side1, idx1) => {
            const card1 = (side1 === 'player' ? gameState.playerField : gameState.opponentField)[idx1];
            if (!card1) return;
            notify("Selecciona el segundo animal político.");
            startTargeting('all', (side2, idx2) => {
                const card2 = (side2 === 'player' ? gameState.playerField : gameState.opponentField)[idx2];
                if (!card2) return;
                
                // Intercambiar Atk/Def base
                const tempAtk = card1.card.atk;
                const tempDef = card1.card.def;
                card1.card.atk = card2.card.atk;
                card1.card.def = card2.card.def;
                card2.card.atk = tempAtk;
                card2.card.def = tempDef;
                
                notify(`¡Historia hecha! ${card1.card.name} y ${card2.card.name} han intercambiado fuerzas.`);
                updateUI();
            });
        });
    },
    "GM_08": (index) => { // BODEGAS DE DESPENSAS
        gameState.opponentField.forEach(s => {
            if (s) {
                // Reducir VC (defensa) permanentemente en el objeto de la carta para este juego
                let currentDef = parseInt(s.card.def) || 0;
                s.card.def = Math.max(0, currentDef - 300).toString();
            }
        });
        notify("¡BODEGAS FILTRADAS! La VC de todos los rivales cae 300.");
        updateUI();
    },
    "GM_10": (index) => { // ACCESO A VIDA LIBRE
        gameState.opponentAttackBlockedUntil = gameState.turnCount + 3;
        notify("¡Justicia Social! El rival no podrá atacar durante 3 turnos.");
        updateUI();
    }
};

function checkEffectSuppression(side) {
    const myField = (side === 'player') ? gameState.playerField : gameState.opponentField;
    const oppField = (side === 'player') ? gameState.opponentField : gameState.playerField;
    
    // Gaby Secretaria (GM_25): Animales pierden efectos el primer turno (de ellos)
    if (gameState.turnCount === 1 && gameState.isFirstTurnEffectsSuppressed) return true;

    // Pluma Feminista (GM_04): Neutraliza todos en el terreno
    if (gameState.playerField.some(s => s && s.card.id === 'GM_04') || 
        gameState.opponentField.some(s => s && s.card.id === 'GM_04')) return true;

    // Auditoria (GM_09) o Jose Alfredo (GM_23): Anulan efectos del RIVAL
    const rivalHasNullifier = oppField.some(s => s && (s.card.id === 'GM_09' || s.card.id === 'GM_023'));
    if (rivalHasNullifier) return true;

    return false;
}

const monsterEffects = {

    "GM_003": (index) => { // DECRETO DEL GOBERNADOR
        notify("¡DECRETO ACTIVADO! Bono de +500 VF/VC aplicado a tus animales políticos.");
        triggerVisualEffect(index);
    },
    "GM_002": (index) => { // DECRETO DEL GOBERNADOR
        notify("¡DECRETO ACTIVADO! Bono de +500 VF/VC aplicado a tus animales políticos.");
        triggerVisualEffect(index);
    },
    "GM_01": (index) => { // MUNDIALITO ESCOLAR
        // Se maneja vía sacrificio, pero podemos poner un hook aquí
        notify("Mundialito activo: Puedes sacrificarlo para traer a Gaby Molina.");
    },
    "GM_25": (index) => { // GABY SECRETARIA
        gameState.isFirstTurnEffectsSuppressed = true;
        notify("¡SECRETARIA MARAVILLA! Los efectos del rival se anulan este primer turno.");
    },
    "AM_02": (index) => { // BURÓCRATA
        gameState.opponentAttackBlockedUntil = gameState.turnCount + 1;
        notify("¡BUROCRACIA! El oponente está demasiado ocupado con el papeleo para atacar.");
    }
};

function triggerVisualEffect(index) {
    const pSlots = document.querySelectorAll('.player-field .slot');
    const cardEl = pSlots[index].querySelector('.card');
    if (cardEl) {
        cardEl.classList.add('effect-pulse');
        setTimeout(() => cardEl.classList.remove('effect-pulse'), 1500);
    }
}

const THEMES = {
    guinda: { color: '#6a1b32', name: 'Gaby Molina', back: 'assets/img/back_guinda.png' },
    azul: { color: '#003366', name: 'Alfonso Martínez', back: 'assets/img/back_azul.png' }
};

// --- Inicialización ---
document.addEventListener('DOMContentLoaded', () => {
    loadCollection();
    setupIntro();
    setupMenuListeners();
});

// --- Lógica de Introducción ---
function setupIntro() {
    const video = document.getElementById('intro-video');
    const btnStart = document.getElementById('btn-start-game');
    const btnSkip = document.getElementById('btn-skip-intro');
    const overlay = document.getElementById('intro-overlay');

    btnStart.addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.style.display = 'none', 500);
        video.play();
        btnSkip.classList.remove('hidden');
        gameState.introStarted = true;
    });

    video.onended = () => {
        finishIntro();
        startBackgroundMusic();
    };
    btnSkip.addEventListener('click', () => {
        finishIntro();
        startBackgroundMusic();
    });
}

function startBackgroundMusic() {
    const music = document.getElementById('bg-music');
    music.play().catch(e => console.error('Error al reproducir audio:', e));
}

function finishIntro() {
    const video = document.getElementById('intro-video');
    video.pause();
    showScreen('main-menu');
}

// --- Navegación y Menú ---
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    
    // Si entramos al tablero, iniciamos UI
    if (screenId === 'game-board') updateUI();
}

function setupMenuListeners() {
    document.getElementById('btn-new-game').addEventListener('click', () => showScreen('diff-screen'));
    
    document.querySelectorAll('.diff-card').forEach(card => {
        card.addEventListener('click', () => {
            gameState.difficulty = card.dataset.level;
            document.getElementById('current-diff').innerText = card.querySelector('h3').innerText;
            showScreen('team-screen');
        });
    });

    document.getElementById('select-guinda').addEventListener('click', () => startGame('guinda'));
    document.getElementById('select-azul').addEventListener('click', () => startGame('azul'));
    document.getElementById('btn-end-turn').addEventListener('click', endTurn);
    document.getElementById('btn-mute').addEventListener('click', toggleMute);
    
    document.getElementById('btn-gallery').addEventListener('click', () => {
        renderGallery();
        showScreen('gallery-screen');
    });
}

function toggleMute() {
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('btn-mute');
    gameState.isMuted = !gameState.isMuted;
    music.muted = gameState.isMuted;
    btn.innerText = gameState.isMuted ? '🔇' : '🔊';
}

// --- Motor de Mazos y Probabilidades ---
function getTeamPool(team) {
    const prefix = team === 'guinda' ? 'GM' : 'AM';
    return Object.values(cardDatabase).filter(c => c.id.startsWith(prefix));
}

function generateDeck(team) {
    const pool = getTeamPool(team);
    if (gameState.difficulty === 'easy') {
        return null; // El modo fácil es infinito, no genera deck fijo
    } else {
        // Generar 80 cartas basadas en la frecuencia del archivo original
        let deck = [];
        for(let i=0; i<80; i++) {
            deck.push(pool[Math.floor(Math.random() * pool.length)]);
        }
        return deck;
    }
}

function drawCard(who) {
    const team = (who === 'player') ? gameState.playerTeam : (gameState.playerTeam === 'guinda' ? 'azul' : 'guinda');
    const pool = getTeamPool(team);
    let card;

    if (gameState.difficulty === 'easy') {
        // Probabilidad infinita: elegir una al azar del pool total siempre
        card = pool[Math.floor(Math.random() * pool.length)];
    } else {
        // Tomar del deck limitado
        const deck = (who === 'player') ? gameState.playerDeck : gameState.opponentDeck;
        if (deck.length > 0) {
            card = deck.pop();
        } else {
            notify("¡Mazo agotado!");
            return false;
        }
    }

    if (who === 'player') {
        gameState.playerHand.push(card);
        checkVictoryConditions();
    }
    else gameState.opponentHand.push(card);
    return true;
}

function checkVictoryConditions() {
    const exodiaIds = ['GM_016', 'GM_017', 'GM_018', 'GM_019', 'GM_020'];
    const playerHasAll = exodiaIds.every(id => gameState.playerHand.some(c => c.id === id));
    
    if (playerHasAll) {
        const msg = "¡VÍNCULO GENERACIONAL! Al unir las 5 etapas de la vida has logrado transformar el futuro; El vínculo entre generaciones te ha dado la gobernatura.";
        notify(msg, 'player');
        setTimeout(() => endGame('player', msg), 2000);
    }
}

// --- Inicio y Turnos ---
function startGame(team) {
    gameState.playerTeam = team;
    document.body.className = `theme-${team}`;
    
    // Inicializar Mazos
    gameState.playerDeck = generateDeck(team);
    gameState.opponentDeck = generateDeck(team === 'guinda' ? 'azul' : 'guinda');

    // Reset general
    gameState.playerBases = 8000;
    gameState.opponentBases = 8000;
    gameState.playerHand = [];
    gameState.opponentHand = [];
    gameState.playerField = [null, null, null, null, null];
    gameState.opponentField = [null, null, null, null, null];
    gameState.playerGraveyard = [];
    gameState.opponentGraveyard = [];
    gameState.hasMoved = false;
    gameState.turnCount = 1;
    gameState.turn = 'player';
    
    // Robar 5 iniciales
    for(let i=0; i<5; i++) {
        drawCard('player');
        drawCard('opponent');
    }

    updateUI();
    showScreen('game-board');
    notify("¡Comienza la Batalla! Tu turno (Turno 1: Prohibido atacar)");
}

// --- Mecánica de Invocación ---
function playCard(handIndex) {
    if (gameState.turn !== 'player') return;
    
    const emptySlot = gameState.playerField.findIndex(s => s === null);
    if (emptySlot === -1) {
        notify("¡No hay espacio en el territorio!");
        return;
    }

    gameState.pendingHandIndex = handIndex;
    document.getElementById('play-modal').classList.remove('hidden');
}

function confirmPlay(mode, visibility) {
    const handIndex = gameState.pendingHandIndex;
    const card = gameState.playerHand[handIndex];
    const emptySlot = gameState.playerField.findIndex(s => s === null);
    
    if (emptySlot !== -1) {
        gameState.playerField[emptySlot] = {
            card: card,
            mode: mode,
            visibility: visibility,
            hasAttacked: false,
            hasChangedPosition: false,
            isPeeking: false
        };
        
        gameState.playerHand.splice(handIndex, 1);
        gameState.hasMoved = true;
        closePlayModal();

        // Si es una carta mágica y se juega abierta, se puede activar o se activa auto
        if (card.type === 'Spell' && visibility === 'open') {
            activateSpell(emptySlot);
        }

        updateUI();
        notify(`Has preparado a ${card.name} en ${mode === 'attack' ? 'ATAQUE' : 'DEFENSA'}`);
    }
}

function closePlayModal() {
    document.getElementById('play-modal').classList.add('hidden');
    gameState.pendingHandIndex = null;
}

// --- Mecánica de Combate ---
function handleFieldClick(index) {
    if (gameState.turn !== 'player') return;
    
    const slot = gameState.playerField[index];
    if (!slot) return;

    // Si ya estamos seleccionando un objetivo para atacar, cancelar selección de atacante al pulsar campo propio
    if (gameState.attackerIndex !== null) {
        gameState.attackerIndex = null;
        updateUI();
        return;
    }

    gameState.activeActionIndex = index;
    openActionModal(index);
}

function openActionModal(index) {
    const slot = gameState.playerField[index];
    const modal = document.getElementById('action-modal');
    const btnAttack = document.getElementById('btn-action-attack');
    const btnSwap = document.getElementById('btn-action-swap');
    const btnActivate = document.getElementById('btn-action-activate');
    const btnPeek = document.getElementById('btn-action-peek');

    // Visibilidad de botones según contexto
    const isSuppressed = checkEffectSuppression('player');
    const canAttack = slot.mode === 'attack' && !slot.hasAttacked && gameState.turnCount > 1;
    const isAttackBlocked = (gameState.playerAttackBlockedUntil >= gameState.turnCount);

    btnAttack.className = `btn-mode ${( !canAttack || isAttackBlocked ) ? 'disabled' : ''}`;
    btnSwap.className = `btn-mode ${(slot.hasAttacked || slot.hasChangedPosition) ? 'disabled' : ''}`;
    
    if (slot.card.desc !== 'N/A' && !isSuppressed) {
        btnActivate.classList.remove('hidden');
    } else {
        btnActivate.classList.add('hidden');
    }

    btnPeek.innerText = slot.isPeeking ? "Dejar de Oji-revelar" : "Oji-revelar (Peek)";

    modal.classList.remove('hidden');
}

function closeActionModal() {
    document.getElementById('action-modal').classList.add('hidden');
    gameState.activeActionIndex = null;
}

function executeCardAction(action) {
    const index = gameState.activeActionIndex;
    if (index === null) return;

    const slot = gameState.playerField[index];

    switch(action) {
        case 'attack':
            if (slot.mode === 'attack' && !slot.hasAttacked && gameState.turnCount > 1) {
                initiateAttack(index);
            } else {
                notify("No puedes atacar en este momento.");
            }
            break;
        case 'swap':
            if (!slot.hasAttacked && !slot.hasChangedPosition) {
                togglePosition(index);
            } else {
                notify("No puedes cambiar de posición esta carta ahora.");
            }
            break;
        case 'peek':
            togglePeek(index);
            break;
        case 'activate':
            triggerCardEffect(index);
            break;
        case 'sacrifice':
            handleSacrifice(index);
            break;
    }
    closeActionModal();
}

function initiateAttack(index) {
    gameState.attackerIndex = index;
    const slot = gameState.playerField[index];
    notify(`Preparando ataque con ${slot.card.name}. Selecciona un rival.`);
    updateUI();
}

function togglePosition(index) {
    const slot = gameState.playerField[index];
    slot.mode = (slot.mode === 'attack') ? 'defense' : 'attack';
    slot.hasChangedPosition = true;
    updateUI();
    notify(`${slot.card.name} ha cambiado a modo ${slot.mode === 'attack' ? 'ATAQUE' : 'DEFENSA'}`);
}

function togglePeek(index) {
    const slot = gameState.playerField[index];
    slot.isPeeking = !slot.isPeeking;
    updateUI();
}

function triggerCardEffect(index, side = 'player') {
    const field = (side === 'player') ? gameState.playerField : gameState.opponentField;
    const slot = field[index];
    if (!slot) return;
    const cardId = slot.card.id;
    
    // Registrar efecto como permanente si no tiene límite de turnos (según la descripción general)
    if (!gameState.activePermanentEffects.includes(cardId)) {
        gameState.activePermanentEffects.push(cardId);
    }

    if (slot.card.type === 'Spell') {
        if (spellEffects[cardId]) {
            spellEffects[cardId](index, side);
            moveToGraveyard(slot.card, side);
            field[index] = null;
            updateUI();
        } else {
            notify(`Esta carta mágica (${slot.card.name}) aún no tiene un efecto programado.`);
        }
    } else if (slot.card.type === 'Monster') {
        if (monsterEffects[cardId]) {
            monsterEffects[cardId](index, side);
            updateUI();
        } else {
            notify(`Habilidad de ${slot.card.name} activa (Efecto permanente registrado).`);
        }
    }
}

function handleOpponentClick(index) {
    if (gameState.isTargetingEffect) {
        gameState.isTargetingEffect = false;
        gameState.targetCallback('opponent', index);
        updateUI();
        return;
    }
    if (gameState.attackerIndex === null) return;
    resolveAttack(gameState.attackerIndex, 'player', index);
}

function resolveAttack(attackerIndex, side = 'player', targetIndex = null) {
    const oppSide = (side === 'player') ? 'opponent' : 'player';
    const attackerField = (side === 'player') ? gameState.playerField : gameState.opponentField;
    const defenderField = (side === 'player') ? gameState.opponentField : gameState.playerField;
    
    const attacker = attackerField[attackerIndex];
    if (!attacker) return;

    // --- Ataque Directo ---
    if (targetIndex === null) {
        const stats = getCardStats(attacker, side);
        if (side === 'player') {
            gameState.opponentBases -= stats.atk;
            notify(`¡ATAQUE DIRECTO! ${attacker.card.name} resta ${stats.atk} al rival.`, 'player');
        } else {
            gameState.playerBases -= stats.atk;
            notify(`¡GOLPE CRÍTICO! ${attacker.card.name} resta ${stats.atk} a tus bases.`, 'opponent');
        }
        attacker.hasAttacked = true;
        checkGameOver();
        updateUI();
        return;
    }

    const defender = defenderField[targetIndex];
    if (!defender) return;

    // --- Hechizos Trampa ---
    if (defender.card.type === 'Spell') {
        notify(`¡TRAMPA REVELADA! El ataque de ${attacker.card.name} activó ${defender.card.name}.`, oppSide);
        triggerCardEffect(targetIndex, oppSide);
        moveToGraveyard(defender.card, oppSide);
        defenderField[targetIndex] = null;
        attacker.hasAttacked = true;
        checkGameOver();
        updateUI();
        return;
    }

    // --- Lógica de Combate ---
    defender.wasTargeted = true; // Para Luis Navarro
    const attackerStats = getCardStats(attacker, side, defender);
    const defenderStats = getCardStats(defender, oppSide, attacker);

    // Penalización AM_08 (Guerra Sucia)
    let am08Penalty = (defender.card.id === 'AM_08') ? 206 : 0;
    if (am08Penalty > 0) notify("¡Guerra Sucia! El atacante pierde fuerza por el desprestigio.", side);

    const atkValue = Math.max(0, attackerStats.atk - am08Penalty);
    const defValue = (defender.mode === 'attack') ? defenderStats.atk : defenderStats.def;

    // --- Resolución ---
    if (defender.mode === 'attack') {
        if (atkValue > defValue) {
            const damage = atkValue - defValue;
            if (oppSide === 'player') gameState.playerBases -= damage; else gameState.opponentBases -= damage;

            // Protección AM_19 (Sacrificio)
            let protected = false;
            if (defender.card.id === 'AM_19') {
                const genericIdx = defenderField.findIndex(s => s && s !== defender && !s.card.name.includes("ALFONZO MARTINEZ"));
                if (genericIdx !== -1) {
                    const generic = defenderField[genericIdx];
                    if (oppSide === 'player') {
                        if (confirm(`¡Destruirán a Alfonso Alcalde! ¿Sacrificar a ${generic.card.name} para salvarlo?`)) {
                            notify(`${generic.card.name} se sacrifica por la causa.`, 'player');
                            moveToGraveyard(generic.card, 'player');
                            defenderField[genericIdx] = null;
                            protected = true;
                        }
                    } else {
                        notify(`¡Protección de Alcalde! ${generic.card.name} se sacrifica.`, 'opponent');
                        moveToGraveyard(generic.card, 'opponent');
                        defenderField[genericIdx] = null;
                        protected = true;
                    }
                }
            }

            if (!protected) {
                moveToGraveyard(defender.card, oppSide);
                defenderField[targetIndex] = null;
                notify(`¡Victoria! ${attacker.card.name} destruyó a ${defender.card.name}.`, side);
            }
        } else if (atkValue < defValue) {
            const damage = defValue - atkValue;
            if (side === 'player') gameState.playerBases -= damage; else gameState.opponentBases -= damage;
            
            moveToGraveyard(attacker.card, side);
            attackerField[attackerIndex] = null;
            notify(`¡Derrota! ${attacker.card.name} fue superado.`, side);

            // Búmerang (GM_11)
            if (defender.card.id === 'GM_11') {
                notify("¡Efecto Búmerang! El daño impacta a ambos.", 'system');
                if (oppSide === 'player') gameState.playerBases -= damage; else gameState.opponentBases -= damage;
            }
        } else {
            notify("¡Combate Nulo! Ambos aspirantes se retiran.", 'system');
            moveToGraveyard(attacker.card, side);
            moveToGraveyard(defender.card, oppSide);
            attackerField[attackerIndex] = null;
            defenderField[targetIndex] = null;
        }
    } else {
        // Contra Defensa
        if (atkValue > defValue) {
            let protected = false;
            if (defender.card.id === 'AM_19') {
                const genericIdx = defenderField.findIndex(s => s && s !== defender && !s.card.name.includes("ALFONZO MARTINEZ"));
                if (genericIdx !== -1) {
                    const generic = defenderField[genericIdx];
                    if (oppSide === 'player') {
                        if (confirm(`¡Alfonso Alcalde en peligro! ¿Sacrificar a ${generic.card.name}?`)) {
                            moveToGraveyard(generic.card, 'player');
                            defenderField[genericIdx] = null;
                            protected = true;
                        }
                    } else {
                        moveToGraveyard(generic.card, 'opponent');
                        defenderField[genericIdx] = null;
                        protected = true;
                    }
                }
            }
            if (!protected) {
                moveToGraveyard(defender.card, oppSide);
                defenderField[targetIndex] = null;
                notify(`Defensa rota: ${defender.card.name} ha sido retirado.`, side);
            }
        } else if (atkValue < defValue) {
            const damage = defValue - atkValue;
            if (side === 'player') gameState.playerBases -= damage; else gameState.opponentBases -= damage;
            notify(`Contraataque defensivo: Pierdes ${damage} bases.`, side);
        } else {
            notify("Resistencia total: Ninguna carta fue destruida.", 'system');
        }
    }

    attacker.hasAttacked = true;
    checkGameOver();
    updateUI();
}

function handleDirectAttack() {
    if (gameState.attackerIndex === null) return;
    const hasOpponentCards = gameState.opponentField.some(s => s !== null);
    if (hasOpponentCards) {
        notify("Debes despejar el territorio del rival antes de atacar directamente.");
        return;
    }
    resolveAttack(gameState.attackerIndex, 'player', null);
}

function checkGameOver() {
    if (gameState.playerBases <= 0) {
        const msg = "HAS SIDO DERROTADO. Michoacán no ha sido recuperada.";
        notify(msg, 'opponent');
        setTimeout(() => endGame('opponent', msg), 2000);
    } else if (gameState.opponentBases <= 0) {
        const msg = "¡VICTORIA TOTAL! Michoacán vuelve a ser territorio de esperanza.";
        notify(msg, 'player');
        setTimeout(() => processVictory(), 2000);
    }
}

function endGame(winner, message) {
    alert(message);
    backToMenu();
}

function processVictory() {
    const allIds = Object.keys(cardDatabase);
    const lockedIds = allIds.filter(id => !gameState.unlockedCards.includes(id));
    
    if (lockedIds.length > 0) {
        const newCardId = lockedIds[Math.floor(Math.random() * lockedIds.length)];
        gameState.unlockedCards.push(newCardId);
        saveCollection();
        
        const card = cardDatabase[newCardId];
        document.getElementById('unlock-img').src = card.img;
        document.getElementById('unlock-name').innerText = card.name;
        document.getElementById('unlock-modal').classList.remove('hidden');
    } else {
        alert("¡VICTORIA TOTAL! Ya has coleccionado todos los aspirantes posibles.");
        backToMenu();
    }
}

function closeUnlockModal() {
    document.getElementById('unlock-modal').classList.add('hidden');
    backToMenu();
}

function backToMenu() {
    gameState.playerBases = 8000;
    gameState.opponentBases = 8000;
    gameState.playerHand = [];
    gameState.opponentHand = [];
    gameState.playerField = [null, null, null, null, null];
    gameState.opponentField = [null, null, null, null, null];
    gameState.playerGraveyard = [];
    gameState.opponentGraveyard = [];
    gameState.activePermanentEffects = [];
    gameState.turnCount = 1;
    gameState.turn = 'player';
    showScreen('main-menu');
}

function endTurn() {
    // --- Lógica de Luis Navarro (GM_022) ---
    const navarroSlot = gameState.playerField.find(s => s && s.card.id === 'GM_022');
    if (navarroSlot && navarroSlot.mode === 'defense' && navarroSlot.wasTargeted) {
        notify("¡Luis Navarro sobrevive! Su gestión eficiente te otorga una carta extra.", 'player');
        drawCard('player');
        navarroSlot.wasTargeted = false;
    }

    gameState.turn = 'opponent';
    gameState.hasMoved = false;
    gameState.attackerIndex = null;
    
    gameState.playerField.forEach(s => { 
        if(s) {
            s.hasAttacked = false; 
            s.hasChangedPosition = false;
            s.isPeeking = false;
        }
    });
    
    updateUI();
    notify("Turno del rival...");
    
    setTimeout(() => {
        cpuPlay();
        gameState.turn = 'player';
        gameState.turnCount++;
        
        drawCard('player');
        
        gameState.opponentField.forEach(s => { if(s) s.hasAttacked = false; });

        gameState.playerField.forEach((s, idx) => {
            if (s && s.expiresAt && s.expiresAt <= gameState.turnCount) {
                notify(`El tiempo se agota: ${s.card.name} regresa al cementerio.`);
                moveToGraveyard(s.card, 'player');
                gameState.playerField[idx] = null;
            }
        });
        
        updateUI();
        notify(`Tu Turno (Campaña ${gameState.turnCount})`);
    }, 1500);
}

function cpuPlay() {
    drawCard('opponent');
    const emptySlot = gameState.opponentField.findIndex(s => s === null);
    if (emptySlot !== -1 && gameState.opponentHand.length > 0) {
        const card = gameState.opponentHand.pop();
        // IA básica: 60% ataque abierta, 40% defensa tapada
        const isAttack = Math.random() > 0.4;
        gameState.opponentField[emptySlot] = {
            card: card,
            mode: isAttack ? 'attack' : 'defense',
            visibility: isAttack ? 'open' : 'hidden',
            hasAttacked: false
        };
    }

    // --- IA: Fase de Ataque ---
    const isAttackBlocked = (gameState.opponentAttackBlockedUntil >= gameState.turnCount);
    if (!isAttackBlocked && gameState.turnCount > 1) {
        gameState.opponentField.forEach((slot, idx) => {
            if (slot && slot.mode === 'attack' && !slot.hasAttacked) {
                const playerSlots = gameState.playerField.map((s, i) => s ? i : null).filter(i => i !== null);
                if (playerSlots.length > 0) {
                    const targetIdx = playerSlots[Math.floor(Math.random() * playerSlots.length)];
                    resolveAttack(idx, 'opponent', targetIdx);
                } else {
                    resolveAttack(idx, 'opponent', null); // Ataque directo
                }
            }
        });
    }
}


// --- Renderizado y Barra Lateral ---
function updateSidebar(card, isHidden = false) {
    if (!card) return;
    
    const sideImg = document.getElementById('side-img');
    const sideName = document.getElementById('side-name');
    const sideType = document.getElementById('side-type');
    const sideAtk = document.getElementById('side-atk');
    const sideDef = document.getElementById('side-def');
    const sideDesc = document.getElementById('side-desc');

    if (isHidden) {
        const opponentColor = (gameState.playerTeam === 'guinda' ? 'azul' : 'guinda');
        sideImg.src = THEMES[opponentColor].back;
        sideName.innerText = "Aspirante Oculto";
        sideType.innerText = "???";
        sideAtk.innerText = "???";
        sideDef.innerText = "???";
        sideDesc.innerText = "La estrategia del rival permanece en las sombras. Deberás oji-revelarla o esperar al combate.";
        return;
    }

    sideImg.src = card.img;
    sideName.innerText = card.name;
    sideType.innerText = card.type === 'Monster' ? 'Animal Político' : 'Maniobra / Estrategia';
    sideAtk.innerText = card.atk;
    sideDef.innerText = card.def;
    sideDesc.innerText = card.desc !== 'N/A' ? card.desc : "Sin descripción adicional. Este animal político confía en su propia fuerza de campaña.";
}

function updateUI() {
    const isTargeting = gameState.isTargetingEffect;
    renderHand();
    renderField();
    renderGraveyards();
    
    // Si estamos en modo selección de efecto, iluminar slots
    if (isTargeting) {
        document.querySelectorAll('.opponent-field .slot').forEach(s => s.classList.add('targetable'));
    }
    document.getElementById('player-bases').innerText = gameState.playerBases;
    document.getElementById('player-bases').style.width = (gameState.playerBases / 8000 * 100) + "%";
    document.getElementById('opponent-bases').innerText = gameState.opponentBases;
    document.getElementById('opponent-bases').style.width = (gameState.opponentBases / 8000 * 100) + "%";

    // Hook para ataque directo en el avatar del oponente
    const oppAvatar = document.querySelector('.player-stats.opponent');
    if (gameState.attackerIndex !== null && !gameState.opponentField.some(s => s !== null)) {
        oppAvatar.classList.add('targetable');
        oppAvatar.onclick = handleDirectAttack;
    } else {
        oppAvatar.classList.remove('targetable');
        oppAvatar.onclick = null;
    }

    // Botón de Terminar Turno (siempre disponible o condicional)
    const btnEnd = document.getElementById('btn-end-turn');
    if (gameState.turn === 'player') {
        btnEnd.classList.add('ready');
    } else {
        btnEnd.classList.remove('ready');
    }
}

function renderHand() {
    const handEl = document.getElementById('player-hand');
    handEl.innerHTML = '';
    
    gameState.playerHand.forEach((card, index) => {
        if (!card) return;
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card';
        cardDiv.innerHTML = `
            <button class="btn-inspect" onclick="event.stopPropagation(); openInspector('${card.id}')">🔍</button>
            <img src="${card.img}" style="width:100%; height:100%; border-radius:8px;">
            <div class="stats-overlay">
                <span>VF: ${card.atk}</span>
                <span>VC: ${card.def}</span>
            </div>
        `;
        cardDiv.onclick = () => playCard(index);
        cardDiv.onmouseenter = () => updateSidebar(card);
        handEl.appendChild(cardDiv);
    });
}

function renderField() {
    const isTargeting = gameState.attackerIndex !== null;

    const pSlots = document.querySelectorAll('.player-field .slot');
    gameState.playerField.forEach((slot, i) => {
        if (!slot) {
            pSlots[i].innerHTML = '';
            pSlots[i].onclick = null;
            return;
        }
        const { card, mode, visibility, hasAttacked, isPeeking } = slot;
        const isAttacker = gameState.attackerIndex === i;
        const playerBack = THEMES[gameState.playerTeam].back;
        
        const showBack = (visibility === 'hidden' && !isPeeking);
        const stats = getCardStats(slot, 'player');

        pSlots[i].innerHTML = `
            <div class="card ${mode === 'defense' ? 'mode-defense' : ''} ${isAttacker ? 'attacker-active' : ''} ${hasAttacked ? 'exhausted' : ''}">
                <button class="btn-inspect" onclick="event.stopPropagation(); openInspector('${card.id}')">🔍</button>
                <img src="${showBack ? playerBack : card.img}" style="width:100%; height:100%; border-radius:8px;">
                <div class="stats-overlay" style="${showBack ? 'display:none;' : ''}">
                    <span class="atk-val ${stats.atk > card.atk ? (stats.atk >= parseInt(card.atk)+1000 ? 'stat-super-boosted' : 'stat-boosted') : ''}">VF: ${stats.atk}</span>
                    <span class="def-val ${stats.def > card.def ? (stats.def >= parseInt(card.def)+1300 ? 'stat-super-boosted' : 'stat-boosted') : ''}">VC: ${stats.def}</span>
                </div>
                ${isPeeking ? '<div class="peek-indicator">👁️</div>' : ''}
            </div>
        `;

        // Animación de conteo si el valor cambió
        const atkEl = pSlots[i].querySelector('.atk-val');
        const defEl = pSlots[i].querySelector('.def-val');
        if (slot.lastAtk !== undefined && slot.lastAtk !== stats.atk) animateValue(atkEl, slot.lastAtk, stats.atk, 500, "VF: ");
        if (slot.lastDef !== undefined && slot.lastDef !== stats.def) animateValue(defEl, slot.lastDef, stats.def, 500, "VC: ");
        
        slot.lastAtk = stats.atk;
        slot.lastDef = stats.def;

        pSlots[i].onclick = () => handleFieldClick(i);
        pSlots[i].onmouseenter = () => updateSidebar(card);
    });

    const oSlots = document.querySelectorAll('.opponent-field .slot');
    gameState.opponentField.forEach((slot, i) => {
        if (!slot) {
            oSlots[i].innerHTML = '';
            oSlots[i].className = `slot ${isTargeting ? 'targetable' : ''}`;
            oSlots[i].onclick = isTargeting ? () => handleOpponentClick(i) : null;
            return;
        }
        const { card, mode, visibility } = slot;
        const opponentBack = THEMES[gameState.playerTeam === 'guinda' ? 'azul' : 'guinda'].back;
        const stats = getCardStats(slot, 'opponent');

        oSlots[i].className = `slot ${isTargeting ? 'targetable' : ''}`;
        oSlots[i].innerHTML = `
            <div class="card ${mode === 'defense' ? 'mode-defense' : ''}">
                <img src="${visibility === 'hidden' ? opponentBack : card.img}" style="width:100%; height:100%; border-radius:8px;">
                <div class="stats-overlay" style="${visibility === 'hidden' ? 'display:none;' : ''}">
                    <span class="atk-val ${stats.atk > card.atk ? (stats.atk >= parseInt(card.atk)+1000 ? 'stat-super-boosted' : 'stat-boosted') : ''}">VF: ${stats.atk}</span>
                    <span class="def-val ${stats.def > card.def ? (stats.def >= parseInt(card.def)+1300 ? 'stat-super-boosted' : 'stat-boosted') : ''}">VC: ${stats.def}</span>
                </div>
            </div>
        `;

        const atkEl = oSlots[i].querySelector('.atk-val');
        const defEl = oSlots[i].querySelector('.def-val');
        if (slot.lastAtk !== undefined && slot.lastAtk !== stats.atk) animateValue(atkEl, slot.lastAtk, stats.atk, 500, "VF: ");
        if (slot.lastDef !== undefined && slot.lastDef !== stats.def) animateValue(defEl, slot.lastDef, stats.def, 500, "VC: ");
        
        slot.lastAtk = stats.atk;
        slot.lastDef = stats.def;

        oSlots[i].onclick = isTargeting ? () => handleOpponentClick(i) : null;
        oSlots[i].onmouseenter = () => updateSidebar(card, visibility === 'hidden');
    });
}

function notify(msg, type = 'system') {
    const container = document.getElementById('game-notifications');
    const note = document.createElement('div');
    note.className = 'notification';
    note.innerText = msg;
    container.appendChild(note);
    setTimeout(() => {
        note.style.opacity = '0';
        setTimeout(() => note.remove(), 500);
    }, 3000);

    // Registro en la bitácora de narración persistente
    const narrationLog = document.getElementById('battle-narration');
    if (narrationLog) {
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        
        let icon = '📢';
        if (type === 'opponent' || msg.toLowerCase().includes('rival') || msg.toLowerCase().includes('cpu')) icon = '🔴';
        else if (type === 'player' || msg.toLowerCase().includes('jugador')) icon = '🔵';
        
        if (msg.toLowerCase().includes('ataca') || msg.toLowerCase().includes('ataque')) icon = '⚔️';
        else if (msg.toLowerCase().includes('efecto') || msg.toLowerCase().includes('activado')) icon = '✨';
        else if (msg.toLowerCase().includes('descartada') || msg.toLowerCase().includes('destruida')) icon = '💀';

        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        entry.innerHTML = `<small>[${timestamp}]</small> ${icon} ${msg}`;
        narrationLog.appendChild(entry);
        narrationLog.scrollTop = narrationLog.scrollHeight;
    }
}

function updateSidebar(card, isHidden = false) {
    const sideImg = document.getElementById('side-img');
    const sideName = document.getElementById('side-name');
    const sideType = document.getElementById('side-type');
    const sideAtk = document.getElementById('side-atk');
    const sideDef = document.getElementById('side-def');
    const sideDesc = document.getElementById('side-desc');

    if (!sideImg) return; 

    if (isHidden) {
        const opponentColor = (gameState.playerTeam === 'guinda' ? 'azul' : 'guinda');
        sideImg.src = THEMES[opponentColor].back;
        sideName.innerText = "Aspirante Oculto";
        sideType.innerText = "???";
        sideAtk.innerText = "???";
        sideAtk.className = "";
        sideDef.innerText = "???";
        sideDef.className = "";
        sideDesc.innerText = "La estrategia del rival permanece en las sombras. Deberás oji-revelarla o esperar al combate.";
        return;
    }
    
    // ... Calcular stats actuales si es una carta en juego, si no usar base
    let currentAtk = card.atk;
    let currentDef = card.def;
    
    const playerSlot = gameState.playerField.find(s => s && s.card === card);
    const opponentSlot = gameState.opponentField.find(s => s && s.card === card);
    const slot = playerSlot || opponentSlot;
    const side = playerSlot ? 'player' : 'opponent';

    if (slot) {
        const stats = getCardStats(slot, side);
        currentAtk = stats.atk;
        currentDef = stats.def;
    }

    sideImg.src = card.img;
    sideName.innerText = card.name;
    sideType.innerText = card.type === 'Monster' ? 'Animal Político' : 'Efecto / Magia';
    
    sideAtk.innerText = currentAtk;
    sideAtk.className = currentAtk > card.atk ? (currentAtk >= parseInt(card.atk)+1000 ? 'stat-super-boosted' : 'stat-boosted') : '';
    
    sideDef.innerText = currentDef;
    sideDef.className = currentDef > card.def ? (currentDef >= parseInt(card.def)+1300 ? 'stat-super-boosted' : 'stat-boosted') : '';
    
    sideDesc.innerText = card.desc !== 'N/A' ? card.desc : "Sin descripción adicional.";
}

function animateValue(obj, start, end, duration, prefix = "") {
    if (!obj) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        obj.innerText = prefix + current;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerText = prefix + end;
        }
    };
    window.requestAnimationFrame(step);
}

function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = '';
    const allCards = Object.values(cardDatabase);
    
    document.getElementById('total-count').innerText = allCards.length;
    document.getElementById('unlocked-count').innerText = gameState.unlockedCards.length;

    allCards.forEach(card => {
        const isUnlocked = gameState.unlockedCards.includes(card.id);
        const cardDiv = document.createElement('div');
        cardDiv.className = `card ${isUnlocked ? '' : 'card-locked'}`;
        cardDiv.innerHTML = `
            <img src="${card.img}" style="width:100%; height:100%; border-radius:8px;">
        `;
        if (isUnlocked) {
            cardDiv.onclick = () => openInspector(card.id);
        }
        grid.appendChild(cardDiv);
    });
}

function openInspector(cardId) {
    const card = cardDatabase[cardId];
    if (!card) return;

    document.getElementById('inspect-img').src = card.img;
    document.getElementById('inspect-name').innerText = card.name;
    document.getElementById('inspect-type').innerText = card.type === 'Monster' ? 'Animal Político' : 'Recurso / Magia';
    document.getElementById('inspect-atk').innerText = card.atk;
    document.getElementById('inspect-def').innerText = card.def;
    document.getElementById('inspect-desc').innerText = card.desc;

    document.getElementById('inspect-modal').classList.remove('hidden');
}

function closeInspector() {
    document.getElementById('inspect-modal').classList.add('hidden');
}

function getCardStats(slot, side, targetSlot = null) {
    if (!slot || !slot.card) return { atk: 0, def: 0 };
    
    let atk = parseInt(slot.card.atk) || 0;
    let def = parseInt(slot.card.def) || 0;

    const myField = (side === 'player') ? gameState.playerField : gameState.opponentField;
    const card = slot.card;

    // --- Definición de Categorías ---
    const isTerritorial = card.id.includes('TERRITORIAL') || card.name.toUpperCase().includes('OPERADOR') || ['GM_001', 'GM_002', 'GM_003', 'GM_004', 'GM_005', 'AM_008'].includes(card.id);
    const isSchool = card.id.includes('ESCOLAR') || ['GM_001', 'GM_016', 'GM_017', 'GM_018', 'GM_019'].includes(card.id) || 
                     /PRIMARIA|SECUNDARIA|PREPARATORIA|UNIVERSIDAD/.test(card.name.toUpperCase());

    // --- Helper para verificar si un efecto está activo (Campo o Permanente) ---
    const isEffectActive = (id) => myField.some(s => s && s.card.id === id) || gameState.activePermanentEffects.includes(id);

    // --- Aplicación de Bonos ---
    
    // 1. Decreto del Gobernador (+500/+500 a todos)
    if (isEffectActive('GM_002') || isEffectActive('GM_003')) {
        if (card.id !== 'GM_002' && card.id !== 'GM_003') {
            atk += 500;
            def += 500;
        }
    }

    // 2. Sergio Esteban (+1000/+1300 a Territoriales)
    if (isEffectActive('GM_024') && isTerritorial && card.id !== 'GM_024') {
        atk += 1000;
        def += 1300;
    }

    // 3. Gaby Secretaria (+700 VC a Escuelas)
    if (isEffectActive('GM_025') && isSchool && card.id !== 'GM_025') {
        def += 700;
    }

    // 4. Raúl Morón (+300 VF vs Vieja Clase Política AM_)
    if (isEffectActive('GM_021') && card.id === 'GM_021' && targetSlot && targetSlot.card.id.startsWith('AM')) {
        atk += 300;
    }

    return { atk, def };
}


function moveToGraveyard(card, side) {
    if (!card) return;
    if (side === 'player') {
        gameState.playerGraveyard.push(card);
    } else {
        gameState.opponentGraveyard.push(card);
    }
    updateUI();
}

function renderGraveyards() {
    const pGY = document.getElementById('player-graveyard').querySelector('.gy-card-top');
    const oGY = document.getElementById('opponent-graveyard').querySelector('.gy-card-top');

    if (gameState.playerGraveyard.length > 0) {
        const topCard = gameState.playerGraveyard[gameState.playerGraveyard.length - 1];
        pGY.style.backgroundImage = `url(${topCard.img})`;
    } else {
        pGY.style.backgroundImage = 'none';
    }

    if (gameState.opponentGraveyard.length > 0) {
        const topCard = gameState.opponentGraveyard[gameState.opponentGraveyard.length - 1];
        oGY.style.backgroundImage = `url(${topCard.img})`;
    } else {
        oGY.style.backgroundImage = 'none';
    }
}

function openGraveyard(side) {
    const gy = (side === 'player') ? gameState.playerGraveyard : gameState.opponentGraveyard;
    const grid = document.getElementById('gy-grid');
    grid.innerHTML = '';
    
    document.getElementById('gy-title').innerText = `Cementerio (${side === 'player' ? 'Tuyo' : 'Rival'})`;

    gy.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card';
        cardDiv.innerHTML = `<img src="${card.img}" style="width:100%; height:100%; border-radius:8px;">`;
        cardDiv.onclick = () => openInspector(card.id);
        grid.appendChild(cardDiv);
    });

    document.getElementById('gy-modal').classList.remove('hidden');
}

function closeGraveyard() {
    document.getElementById('gy-modal').classList.add('hidden');
}

function pickFromGraveyard(side, callback) {
    const gy = (side === 'player') ? gameState.playerGraveyard : gameState.opponentGraveyard;
    if (gy.length === 0) {
        notify("El cementerio está vacío.");
        return;
    }

    const grid = document.getElementById('gy-grid');
    grid.innerHTML = '';
    document.getElementById('gy-title').innerText = "Selecciona un aspirante para revivir";

    gy.forEach((card, index) => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card selectable-card';
        cardDiv.innerHTML = `<img src="${card.img}" style="width:100%; height:100%; border-radius:8px;">`;
        cardDiv.onclick = () => {
            callback(index);
            closeGraveyard();
        };
        grid.appendChild(cardDiv);
    });

    document.getElementById('gy-modal').classList.remove('hidden');
}

function startTargeting(type, callback) {
    gameState.isTargetingEffect = true;
    gameState.targetCallback = callback;
    notify(`Selecciona un objetivo en el campo ${type === 'enemy' ? 'rival' : 'aliado'}`);
    updateUI();
}

function handleSacrifice(index) {
    const slot = gameState.playerField[index];
    if (!slot || slot.card.type !== 'Monster') {
        notify("Solo los Animales Políticos pueden ser sacrificados.");
        return;
    }

    if (slot.hasAttacked) {
        notify(`${slot.card.name} ya ha operado hoy (atacó) y no puede ser sacrificado hasta mañana.`);
        return;
    }

    const cardId = slot.card.id;
    let specialHandled = false;

    // --- Efecto: GM_01 (Mundialito Escolar) ---
    if (cardId === 'GM_01') {
        triggerMundialitoSelection(index);
        specialHandled = true;
    }

    if (!specialHandled) {
        // Lógica de sacrificio genérica: robar 1 y curar rival
        const canDraw = drawCard('player');
        if (!canDraw) {
            notify("Sacrificio cancelado: No hay cartas en el mazo.");
            return;
        }
        const healValue = Math.floor((parseInt(slot.card.def) || 0) / 4);
        gameState.opponentBases += healValue;
        if (gameState.opponentBases > 15000) gameState.opponentBases = 15000;
        notify(`¡Sacrificio estratégico! Robas 1 carta y el rival recupera ${healValue} puntos (Capped 15k).`);
    }
    
    moveToGraveyard(slot.card, 'player');
    gameState.playerField[index] = null;
    updateUI();
}


function triggerMundialitoSelection(slotIndex) {
    const pool = Object.values(cardDatabase).filter(c => 
        (c.name.toUpperCase().includes('GABY MOLINA') || c.id === 'GM_020' || c.id === 'GM_025') 
        && c.id !== 'GM_001' // Evitar el mismo mundialito
    );
    
    // Mezclar y tomar 3
    const shuffled = pool.sort(() => 0.5 - Math.random());
    const selection = shuffled.slice(0, 3);
    
    const grid = document.getElementById('choice-grid');
    grid.innerHTML = '';
    
    selection.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card choice-card';
        cardDiv.innerHTML = `<img src="${card.img}" alt="${card.name}">`;
        cardDiv.onclick = () => {
            gameState.playerField[slotIndex] = {
                card: card,
                mode: 'attack',
                visibility: 'open',
                hasAttacked: false,
                hasChangedPosition: false,
                isPeeking: false
            };
            document.getElementById('choice-modal').classList.add('hidden');
            notify(`¡Elección estratégica! ${card.name} se une a la batalla.`);
            updateUI();
        };
        grid.appendChild(cardDiv);
    });
    
    document.getElementById('choice-modal').classList.remove('hidden');
}

window.confirmPlay = confirmPlay;
window.closePlayModal = closePlayModal;
window.openActionModal = openActionModal;
window.closeActionModal = closeActionModal;
window.executeCardAction = executeCardAction;
window.handleDirectAttack = handleDirectAttack;
window.handleFieldClick = handleFieldClick;
window.handleOpponentClick = handleOpponentClick;
window.showScreen = showScreen;
window.openInspector = openInspector;
window.closeInspector = closeInspector;
window.closeUnlockModal = closeUnlockModal;
window.openGraveyard = openGraveyard;
window.closeGraveyard = closeGraveyard;
window.handleSacrifice = handleSacrifice;
window.updateSidebar = updateSidebar;

// --- Inicialización de Eventos de Interfaz ---
document.addEventListener('DOMContentLoaded', () => {
    const musicSelect = document.getElementById('music-select');
    if (musicSelect) {
        musicSelect.addEventListener('change', (e) => {
            const music = document.getElementById('bg-music');
            music.src = `assets/audio/${e.target.value}`;
            music.play();
            notify(`Sintonizando ${e.target.options[e.target.selectedIndex].text}...`, 'system');
        });
    }
});
