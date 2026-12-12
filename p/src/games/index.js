import TicTacToe from './TicTacToe.jsx'
import ConnectFour from './ConnectFour.jsx'
import Memory from './Memory.jsx'
import Simon from './Simon.jsx'
import Snake from './Snake.jsx'
import WhackAMole from './WhackAMole.jsx'
import Game2048 from './Game2048.jsx'
import Minesweeper from './Minesweeper.jsx'
import SlidingPuzzle from './SlidingPuzzle.jsx'
import GuessNumber from './GuessNumber.jsx'
import Hangman from './Hangman.jsx'
import RockPaperScissors from './RockPaperScissors.jsx'

export const CATEGORIES = ['Tous', '2 joueurs', 'Arcade', 'Réflexion', 'Mémoire', 'Mots & chiffres']

// bestKey / bestLabel : record affiché sur la carte de l'accueil
export const GAMES = [
  { id: 'morpion', color: '#FF5A5F', ink: '#fff', name: 'Morpion', emoji: '⭕', cat: '2 joueurs', desc: 'Alignez trois symboles contre l\'ordinateur ou un ami.', component: TicTacToe },
  { id: 'puissance4', color: '#FFC83D', ink: '#3a2a00', name: 'Puissance 4', emoji: '🔴', cat: '2 joueurs', desc: 'Alignez quatre jetons avant votre adversaire.', component: ConnectFour },
  { id: 'pfc', color: '#FF8A3D', ink: '#fff', name: 'Pierre-Feuille-Ciseaux', emoji: '✊', cat: '2 joueurs', desc: 'Le grand classique contre l\'ordinateur.', component: RockPaperScissors },
  { id: 'snake', color: '#2BC48A', ink: '#fff', name: 'Snake', emoji: '🐍', cat: 'Arcade', desc: 'Mangez les pommes, ne touchez pas les murs.', component: Snake, bestKey: 'snake', bestLabel: 'pts' },
  { id: 'taupe', color: '#B07A4F', ink: '#fff', name: 'Tape-taupe', emoji: '🐹', cat: 'Arcade', desc: 'Tapez la taupe le plus vite possible en 30 s.', component: WhackAMole, bestKey: 'mole', bestLabel: 'pts' },
  { id: '2048', color: '#F2B134', ink: '#3a2a00', name: '2048', emoji: '🔢', cat: 'Réflexion', desc: 'Fusionnez les tuiles pour atteindre 2048.', component: Game2048, bestKey: '2048', bestLabel: 'pts' },
  { id: 'demineur', color: '#5A6BFF', ink: '#fff', name: 'Démineur', emoji: '💣', cat: 'Réflexion', desc: 'Ouvrez toutes les cases sans toucher une mine.', component: Minesweeper, bestKey: 'mines', bestLabel: 's' },
  { id: 'taquin', color: '#14B8A6', ink: '#fff', name: 'Taquin', emoji: '🧩', cat: 'Réflexion', desc: 'Faites glisser les tuiles pour les remettre dans l\'ordre.', component: SlidingPuzzle, bestKey: 'taquin', bestLabel: 'coups' },
  { id: 'memory', color: '#A66CFF', ink: '#fff', name: 'Memory', emoji: '🃏', cat: 'Mémoire', desc: 'Retournez les cartes et retrouvez toutes les paires.', component: Memory, bestKey: 'memory', bestLabel: 'coups' },
  { id: 'simon', color: '#FF5FA2', ink: '#fff', name: 'Simon', emoji: '🎨', cat: 'Mémoire', desc: 'Répétez la séquence de couleurs, de plus en plus longue.', component: Simon, bestKey: 'simon', bestLabel: 'niv.' },
  { id: 'pendu', color: '#3D8BFF', ink: '#fff', name: 'Pendu', emoji: '🔤', cat: 'Mots & chiffres', desc: 'Devinez le mot caché lettre par lettre.', component: Hangman },
  { id: 'devine', color: '#22B8E0', ink: '#fff', name: 'Devine le nombre', emoji: '🎯', cat: 'Mots & chiffres', desc: 'Trouvez le nombre secret entre 1 et 100.', component: GuessNumber, bestKey: 'guess', bestLabel: 'essais' },
]
