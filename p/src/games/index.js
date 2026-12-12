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
  { id: 'morpion', name: 'Morpion', emoji: '⭕', cat: '2 joueurs', desc: 'Alignez trois symboles contre l\'ordinateur ou un ami.', component: TicTacToe },
  { id: 'puissance4', name: 'Puissance 4', emoji: '🔴', cat: '2 joueurs', desc: 'Alignez quatre jetons avant votre adversaire.', component: ConnectFour },
  { id: 'pfc', name: 'Pierre-Feuille-Ciseaux', emoji: '✊', cat: '2 joueurs', desc: 'Le grand classique contre l\'ordinateur.', component: RockPaperScissors },
  { id: 'snake', name: 'Snake', emoji: '🐍', cat: 'Arcade', desc: 'Mangez les pommes, ne touchez pas les murs.', component: Snake, bestKey: 'snake', bestLabel: 'pts' },
  { id: 'taupe', name: 'Tape-taupe', emoji: '🐹', cat: 'Arcade', desc: 'Tapez la taupe le plus vite possible en 30 s.', component: WhackAMole, bestKey: 'mole', bestLabel: 'pts' },
  { id: '2048', name: '2048', emoji: '🔢', cat: 'Réflexion', desc: 'Fusionnez les tuiles pour atteindre 2048.', component: Game2048, bestKey: '2048', bestLabel: 'pts' },
  { id: 'demineur', name: 'Démineur', emoji: '💣', cat: 'Réflexion', desc: 'Ouvrez toutes les cases sans toucher une mine.', component: Minesweeper, bestKey: 'mines', bestLabel: 's' },
  { id: 'taquin', name: 'Taquin', emoji: '🧩', cat: 'Réflexion', desc: 'Faites glisser les tuiles pour les remettre dans l\'ordre.', component: SlidingPuzzle, bestKey: 'taquin', bestLabel: 'coups' },
  { id: 'memory', name: 'Memory', emoji: '🃏', cat: 'Mémoire', desc: 'Retournez les cartes et retrouvez toutes les paires.', component: Memory, bestKey: 'memory', bestLabel: 'coups' },
  { id: 'simon', name: 'Simon', emoji: '🎨', cat: 'Mémoire', desc: 'Répétez la séquence de couleurs, de plus en plus longue.', component: Simon, bestKey: 'simon', bestLabel: 'niv.' },
  { id: 'pendu', name: 'Pendu', emoji: '🔤', cat: 'Mots & chiffres', desc: 'Devinez le mot caché lettre par lettre.', component: Hangman },
  { id: 'devine', name: 'Devine le nombre', emoji: '🎯', cat: 'Mots & chiffres', desc: 'Trouvez le nombre secret entre 1 et 100.', component: GuessNumber, bestKey: 'guess', bestLabel: 'essais' },
]
