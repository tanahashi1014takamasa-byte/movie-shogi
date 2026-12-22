import { useState, useEffect, useRef } from 'react'
import { supabase } from './supabase'
import './App.css'

import cube from './assets/キューブ.png'
import mimi from './assets/ミミ.png'
import mist from './assets/ミスト.png'
import rashomon from './assets/羅生門.png'
import suspiria from './assets/サスペリア.png'
import zodiac from './assets/ゾディアック.png'
import weaponHuman from './assets/武器人間.png'
import titanic from './assets/タイタニック.png'
import kokuhou from './assets/国宝.png'
import setokan from './assets/セトカン.png'
import yoshizawa from './assets/吉沢亮.png'
import ryusei from './assets/横浜流星.png'
import warGame from './assets/ウォーゲーム.png'
import psychoGoreman from './assets/サイコ・ゴアマン.png'
import logo from './assets/ロゴ.png'
import menu1 from './assets/menu_1.png'
import menu2 from './assets/menu_2.png'
import menu3 from './assets/menu_3.png'
import menu4 from './assets/menu_4.gif'
import m1 from './assets/m_1.gif'
import m2 from './assets/m_2.gif'
import m3 from './assets/m_3.gif'
import m4 from './assets/m_4.gif'
import m5 from './assets/m_5.gif'
import m6 from './assets/m_6.gif'
import trex from './assets/trex.gif'
import sharkAttack from './assets/shark-attack.gif'
import sharkAttack2 from './assets/shark-attack_2.gif'
import syogiSound from './assets/syogi_s01.mp3'
import guideText from './assets/guide.txt?raw'

import gameScreen from './assets/game_screen.png'
import whiteWhaleVHS from './assets/白鯨_VHS.png'
import midsummerVHS from './assets/ミッドサマー_VHS.png'
import funnygameVHS from './assets/ファニーゲーム.png'
import squidGameVhs from './assets/イカゲーム_VHS.png'
import usoguiVHS from './assets/嘘喰い_VHS.png'
import interestAreaVHS from './assets/関心領域_VHS.png'
import bugoniaVhs from './assets/ブゴニア_VHS.png'
import estherVhs from './assets/エスター_VHS.png'
import backroomsVhs from './assets/バックルームズ_VHS.png'
import dNote from './assets/D_note.png'
import character from './assets/chracter.gif'
import npcFaceIcon from './assets/npc_face_icon.png'

import gameCharacter from './assets/game_character.png'

import movies2022 from './assets/movies2022.txt?raw'
import movies2023 from './assets/movies2023.txt?raw'
import movies2024 from './assets/movies2024.txt?raw'
import movies2025 from './assets/movies2025.txt?raw'
import movies2026 from './assets/movies2026.txt?raw'
import moviesBest from './assets/BEST.txt?raw'

import welcomeMusic from './assets/Welcome.mp3'
import rentalSound from './assets/rental.mp3'
import rentalCompleteSound from './assets/rental_2.mp3'
import jurassicMusic from './assets/ジュラシックパーク_テーマ.mp3'
import backToTheFutureLogo from './assets/Back_to_the_Future_logo.png'
import deloreanVideo from './assets/デロリアン.mp4'
import backToTheFutureMusic from './assets/BackToTheFuture.mp3'
import lightsaber from './assets/ライトセーバー.gif'
import starWarsMusic from './assets/スターウォーズのテーマ.mp3'
import jawsMusic from './assets/ジョーズのテーマ.mp3'
import spiderManMusic from './assets/スパイダーマンのテーマ.mp3'
import universalMusic from './assets/ユニバのテーマ.mp3'
import spiderWeb from './assets/web.gif'

import whiteWhale from './assets/白鯨.png'
import whiteWhale2 from './assets/白鯨_2.png'
import whiteWhale3 from './assets/白鯨_3.png'
import funnyGame from './assets/ファニーゲーム_2.png'
import deathNotePiece from './assets/デスノート.png'
import midsummerPiece from './assets/ミッドサマー.png'
import squidGamePiece from './assets/イカゲーム.png'
import usoguiPiece from './assets/嘘喰い.png'
import interestArea from './assets/関心領域.png'
import esther from './assets/エスター.png'
import bugonia from './assets/ブゴニア.png'
import backrooms from './assets/バックルームズ.png'
import hamukappa from './assets/ハムカッパ.png'

import shark2 from './assets/shark_2.gif'
import blood from './assets/blood.png'
import megaphoneGirl from './assets/T.png'
import megaphoneGirlFace from './assets/T_2.png'
import squidDarumaVideo from './assets/だるまさんがころんだ.mp4'

import jaws from './assets/jaws.png'

import cpuBattle from './assets/CPU対戦.png'

import note from './assets/note.png'

function App() {
  const [screen, setScreen] = useState('opening')
  const [cpuLevel, setCpuLevel] = useState('EASY')
  const [guidePieceIndex, setGuidePieceIndex] = useState(0)

  const [playerPosition, setPlayerPosition] = useState({ x: 200, y: 200 })
 
const [floorPixels, setFloorPixels] = useState(null)

useEffect(() => {
  const image = new Image()
  image.src = gameScreen

  image.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1670
    canvas.height = 941

    const ctx = canvas.getContext('2d')
    ctx.drawImage(image, 0, 0)

    setFloorPixels(ctx.getImageData(0, 0, 1670, 941).data)
  }
}, [])

const isWalkable = (x, y) => {
  if (!floorPixels) return false

  const imageWidth = 1670
  const imageHeight = 941

  // 主人公の足元を調べる
  const px = Math.round(x + 48)
  const py = Math.round(y + 120)

  if (px < 0 || px >= imageWidth || py < 0 || py >= imageHeight) {
    return false
  }

  const index = (py * imageWidth + px) * 4
  const r = floorPixels[index]
  const g = floorPixels[index + 1]
  const b = floorPixels[index + 2]

  // 木の床に近い色か判定
  return (
    r >= 195 && r <= 240 &&
    g >= 135 && g <= 190 &&
    b >= 80 && b <= 145 &&
    r > g && g > b
  )
}




  const [playerDirection, setPlayerDirection] = useState('down')
  const [playerFrame, setPlayerFrame] = useState(0)
  const moveIntervalRef = useRef(null)
  

const movePlayer = (direction) => {
  setPlayerPosition((pos) => {
  let next = { ...pos }

  if (direction === 'up') next.y -= 32
  if (direction === 'down') next.y += 32
  if (direction === 'left') next.x -= 32
  if (direction === 'right') next.x += 32

  if (!isWalkable(next.x, next.y)) return pos

  if (next.x < 0 || next.y < 0 || next.x > 1574 || next.y > 813) {
    return pos
  }

  return next
})

  setPlayerDirection(direction)
  setPlayerFrame((frame) => (frame + 1) % 3)
}

const [shopCommand, setShopCommand] = useState([])
const [showRentalList, setShowRentalList] = useState(false)
const startMoving = (direction) => {
  clearInterval(moveIntervalRef.current)
  
  if (direction === 'up' || direction === 'down') {
  setShopCommand(prev => [...prev, direction].slice(-2))
}
  
  movePlayer(direction)
  moveIntervalRef.current = setInterval(() => {
    movePlayer(direction)
  }, 180)
}

const stopMoving = () => {
  clearInterval(moveIntervalRef.current)
  moveIntervalRef.current = null
}


  useEffect(() => {
  if (screen === 'piece-guide') {
    window.scrollTo(0, 0)
  }
}, [screen])




  const guidePieces = [
  { name: 'タイタニック', image: titanic },
  { name: '国宝', image: kokuhou },
  { name: 'ミミ', image: mimi },
  { name: 'サイコ・ゴアマン', image: psychoGoreman },
  { name: 'ミスト', image: mist },
  { name: '羅生門', image: rashomon },
  { name: 'サスペリア', image: suspiria },
  { name: 'ゾディアック', image: zodiac },
  { name: '武器人間', image: weaponHuman },
  { name: 'ウォーゲーム', image: warGame },
  { name: 'CUBE', image: cube },
  { name: '吉沢亮', image: yoshizawa },
  { name: '横浜流星', image: ryusei },
]

const getGuideDescription = (pieceName) => {
  const sections = guideText.split(/\n\s*\n/)

  const section = sections.find((text) =>
    text.startsWith(`【${pieceName}】`)
  )

  return section || ''
}

const getGuideMoves = (pieceName) => {
  const moves = []

  if (pieceName === 'タイタニック' || pieceName === 'ミスト') {
    moves.push(
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1], [0, 1],
      [1, -1], [1, 0], [1, 1]
    )
  }

  if (
  pieceName === '国宝' ||
  pieceName === 'サイコ・ゴアマン' ||
  pieceName === 'セトカン'
) {
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1], [0, 1],
    [1, -1], [1, 0], [1, 1]
  ]

  directions.forEach(([dr, dc]) => {
    for (let i = 1; i <= 2; i++) {
      moves.push([dr * i, dc * i])
    }
  })
}

 if (pieceName === 'ミミ') {
  moves.push(
    [1, -1], [1, 0], [1, 1],
    [0, -1],          [0, 1],
    [-1, 0]
  )
}

  if (pieceName === '羅生門') {
    moves.push(
      [-1, 0],
      [-2, 0]
    )
  }

  if (pieceName === 'サスペリア') {
  moves.push(
    [-2, -2], [-2, -1], [-2, 0], [-2, 1], [-2, 2],
    [-1, -2],                             [-1, 2],
    [0, -2],                               [0, 2],
    [1, -2],                               [1, 2],
    [2, -2],  [2, -1],  [2, 0],  [2, 1],  [2, 2]
  )
}

 if (pieceName === 'ゾディアック') {
  moves.push(
    [-1, 0],
    [0, -1],
    [0, 1],
    [-2, -2],
    [-2, 2]
  )
}

  if (pieceName === '武器人間') {
    moves.push(
      [-1, -1], [-1, 1],
      [1, -1], [1, 1]
    )
  }


  if (pieceName === 'CUBE') {
    moves.push(
      [-1, 0]
    )
  }

  if (pieceName === '吉沢亮') {
  moves.push(
    [-1, 0],
    [-2, 0],
    [1, 0],
    [2, 0],
    [0, -1],
    [0, -2],
    [0, 1],
    [0, 2]
  )
}

  if (pieceName === '横浜流星') {
  moves.push(
    [-1, -1],
    [-2, -2],
    [-1, 1],
    [-2, 2],
    [1, -1],
    [2, -2],
    [1, 1],
    [2, 2]
  )
}

  return moves
}

  const [playerSide, setPlayerSide] = useState(null)
  const [turn, setTurn] = useState('player')
  const [mistMoveCount, setMistMoveCount] = useState({
  player: 0,
  opponent: 0,
})
const [trapCube, setTrapCube] = useState(null)
const [opponentTrapCube, setOpponentTrapCube] = useState(null)
  const [result, setResult] = useState(null)
  const [roomId, setRoomId] = useState(null)
  const [onlineScreen, setOnlineScreen] = useState(false)
  
 



  
  useEffect(() => {
  if (screen !== 'game' || roomId || result) return
  if (
  turn !== 'funnyGame' &&
  turn !== (playerSide === 'player' ? 'opponent' : 'player')
) return

const funnyGameTarget =
  funnyGameNextTarget ??
  (Math.random() < 0.5 ? 'own' : 'enemy')

if (turn === 'funnyGame' && funnyGameNextTarget === null) {
  setFunnyGameNextTarget(funnyGameTarget)
}

 const cpuPieces = pieces.filter((piece) =>
  turn === 'funnyGame'
    ? piece.name === 'ファニーゲーム'
    : (piece.side ?? 'player') === 'opponent'
)


const moves = cpuPieces.flatMap((piece) =>
  getLegalMoves(
    piece,
    pieces.filter(
      (p) => !(p.name === 'ミスト' && (p.side ?? 'player') === 'player')
    )
  ).map((move) => ({
    piece,
    move,
  }))
).filter(({ move }) =>
  !pieces.some((area) =>
    area.name === '関心領域' &&
    (
(move.row === area.row && move.col === area.col) ||
(move.row === area.row - 1 && move.col === area.col) ||
(move.row === area.row + 1 && move.col === area.col) ||
(move.row === area.row && move.col === area.col - 1) ||
(move.row === area.row && move.col === area.col + 1)
    )
  )
)

const safeMoves = moves.filter(({ piece, move }) => {
  if (turn !== 'funnyGame') return true

  const target = pieces.find(
    (p) =>
      p.row === move.row &&
      p.col === move.col &&
      !(p.name === '白鯨' && p.whaleHidden)
  )

  if (!target) return true
  if (target.name === 'ファニーゲーム') return false

  const sameSide =
    (target.side ?? 'player') === (piece.side ?? 'player')

  return funnyGameTarget === 'own' ? sameSide : !sameSide
})

const dangerousMoves = moves.filter(({ piece, move }) =>
  pieces.some((enemy) => {
    if (
      enemy.name === 'ファニーゲーム' ||
      (enemy.side ?? 'player') === (piece.side ?? 'player') ||
      (enemy.name === '白鯨' && enemy.whaleHidden)
    ) {
      return false
    }

    return getLegalMoves(enemy, pieces).some(
      (enemyMove) =>
        enemyMove.row === move.row &&
        enemyMove.col === move.col
    )
  })
)

const threatenedCpuPieces = cpuPieces.filter((piece) =>
  pieces.some((enemy) => {
    if (
      (enemy.side ?? 'player') === (piece.side ?? 'player') ||
      enemy.name === 'ファニーゲーム' ||
      (enemy.name === '白鯨' && enemy.whaleHidden)
    ) {
      return false
    }

    return getLegalMoves(enemy, pieces).some(
      (enemyMove) =>
        enemyMove.row === piece.row &&
        enemyMove.col === piece.col
    )
  })
)

const escapeMoves = safeMoves.filter(({ piece, move }) =>
  threatenedCpuPieces.includes(piece) &&
  !dangerousMoves.some(
    (danger) =>
      danger.piece === piece &&
      danger.move.row === move.row &&
      danger.move.col === move.col
  )
)

if (safeMoves.length === 0) {
  if (turn === 'funnyGame') {
    setTurn(playerSide)
  }
  return
}

const captureMoves = safeMoves.filter(({ piece, move }) =>
  pieces.some(
    (target) =>
      target.row === move.row &&
      target.col === move.col &&
      target.name !== 'ミスト' &&
      !(target.name === '白鯨' && target.whaleHidden) &&
      (
        turn === 'funnyGame' ||
        (target.side ?? 'player') !== (piece.side ?? 'player')
      )
  )
)

const titanMoves = safeMoves.filter(({ move }) =>
  pieces.some(
    (target) =>
      target.row === move.row &&
      target.col === move.col &&
      target.name === 'タイタニック' &&
      (
        turn === 'funnyGame' ||
        (target.side ?? 'player') !== 'opponent'
      )
  )
)

const whaleMoves = safeMoves.filter(({ move }) =>
  pieces.some(
    (target) =>
      target.row === move.row &&
      target.col === move.col &&
      target.name === '白鯨' &&
      target.whaleHidden
  )
)

const recklessMode = turn === 'funnyGame' && Math.random() < 0.2

const preferredMoves =
  turn === 'funnyGame' && !recklessMode
    ? safeMoves.filter(({ piece, move }) =>
        !dangerousMoves.some(
          (danger) =>
            danger.piece === piece &&
            danger.move.row === move.row &&
            danger.move.col === move.col
        )
      )
    : turn !== 'funnyGame' && cpuLevel === 'NORMAL'
      ? safeMoves.filter(({ piece, move }) =>
          !dangerousMoves.some(
            (danger) =>
              danger.piece === piece &&
              danger.move.row === move.row &&
              danger.move.col === move.col
          )
        )
      : safeMoves

const evaluatedMoves =
  preferredMoves.length > 0 ? preferredMoves : safeMoves

const evaluatedTitanMoves = titanMoves.filter(({ piece, move }) =>
  evaluatedMoves.some(
    (candidate) =>
      candidate.piece === piece &&
      candidate.move.row === move.row &&
      candidate.move.col === move.col
  )
)

const evaluatedWhaleMoves = whaleMoves.filter(({ piece, move }) =>
  evaluatedMoves.some(
    (candidate) =>
      candidate.piece === piece &&
      candidate.move.row === move.row &&
      candidate.move.col === move.col
  )
)

const evaluatedCaptureMoves = captureMoves.filter(({ piece, move }) =>
  evaluatedMoves.some(
    (candidate) =>
      candidate.piece === piece &&
      candidate.move.row === move.row &&
      candidate.move.col === move.col
  )
)

const pieceValues = {
  'タイタニック': 100,
  '白鯨': 90,
  '国宝': 80,
  'サイコ・ゴアマン': 70,
  'ミスト': 60,
  'ゾディアック': 50,
  'CUBE': 40,
}

const highestCaptureValue = Math.max(
  0,
  ...evaluatedCaptureMoves.map(({ move }) => {
    const target = pieces.find(
      (p) => p.row === move.row && p.col === move.col
    )
    return pieceValues[target?.name] ?? 10
  })
)

const bestCaptureMoves = evaluatedCaptureMoves.filter(({ move }) => {
  const target = pieces.find(
    (p) => p.row === move.row && p.col === move.col
  )
  return (pieceValues[target?.name] ?? 10) === highestCaptureValue
})

const hardPieceValues = {
  'タイタニック': 10000,
  '国宝': 900,
  '吉沢亮': 850,
  '横浜流星': 850,
  'ミミ': 800,
  'サイコ・ゴアマン': 800,
  '武器人間': 750,
  'ゾディアック': 700,
  'サスペリア': 650,
  '羅生門': 600,
  'ミスト': 550,
  'ウォーゲーム': 500,
  'CUBE': 100,
}

const evaluateHardBoard = (board, cpuSide, cpuHand = [], enemyHand = []) => {
  const boardScore = board.reduce((score, piece) => {
    const value = hardPieceValues[piece.name] ?? 0
    const side = piece.side ?? 'player'

    return score + (side === cpuSide ? value : -value)
  }, 0)

  const mobilityScore = board.reduce((score, piece) => {
    const side = piece.side ?? 'player'
    const moves = getLegalMoves(piece, board).length
    const value = moves * 2

    return score + (side === cpuSide ? value : -value)
  }, 0)

  const attackScore = board.reduce((score, piece) => {
    const side = piece.side ?? 'player'

    const attackValue = getLegalMoves(piece, board).reduce(
      (total, move) => {
        const target = board.find(
          (p) =>
            p.row === move.row &&
            p.col === move.col &&
            (p.side ?? 'player') !== side &&
            !(p.name === '白鯨' && p.whaleHidden)
        )

        if (!target) return total

        return total + Math.round(
          Math.min(hardPieceValues[target.name] ?? 0, 1000) * 0.25
        )
      },
      0
    )

    return score + (side === cpuSide ? attackValue : -attackValue)
  }, 0)

  const cpuHandScore = cpuHand.reduce(
    (score, piece) => score + (hardPieceValues[piece.name] ?? 0),
    0
  )

  const enemyHandScore = enemyHand.reduce(
    (score, piece) => score + (hardPieceValues[piece.name] ?? 0),
    0
  )

  return boardScore + mobilityScore + attackScore + cpuHandScore - enemyHandScore
}

const simulateHardMove = (board, choice) => {
  const capturedPieces = board.filter(
  (piece) =>
    piece.row === choice.move.row &&
    piece.col === choice.move.col
)

const target = capturedPieces[0]

const cpuTrapCubeCaptured = capturedPieces.some(
  (captured) =>
    captured.name === 'CUBE' &&
    captured.col === trapCube
)

  if (choice.fromHand) {
  return [
    ...board,
    {
      ...choice.piece,
      row: choice.move.row,
      col: choice.move.col,
      side: choice.piece.side,
      fromHand: undefined,
      handIndex: undefined,
    },
  ]
}

  return board
  .filter((piece) =>
    !capturedPieces.includes(piece) &&
    (!cpuTrapCubeCaptured || piece !== choice.piece)
  )
    .map((piece) =>
      piece === choice.piece
        ? {
            ...piece,
            row: choice.move.row,
            col: choice.move.col,
            ...(piece.name === 'ミミ' &&
choice.move.row >= 6
  ? {
      name: 'サイコ・ゴアマン',
      image: psychoGoreman,
    }
  : {}),
          }
        : piece
    )
}

const simulateHardHand = (hand, choice, capturedPieces) => {
  let nextHand = choice.fromHand
    ? hand.filter((_, index) => index !== choice.handIndex)
    : [...hand]

    const cpuTrapCubeCaptured =
  capturedPieces.some(
    (captured) =>
      captured.name === 'CUBE' &&
      captured.col === trapCube
  )

  if (
  choice.piece.name === 'ゾディアック' &&
  !cpuTrapCubeCaptured
) {
    const newHand = capturedPieces.filter(
  (captured) =>
    captured.name !== '国宝' &&
    !(captured.name === 'CUBE' && captured.col === trapCube)
)

    nextHand = [...nextHand, ...newHand]
  }

  const kokuhou = capturedPieces.find(
    (captured) => captured.name === '国宝'
  )

  if (kokuhou) {
    nextHand = [
      ...nextHand,
      { ...kokuhou, name: '吉沢亮', image: yoshizawa },
      { ...kokuhou, name: '横浜流星', image: ryusei },
    ]
  }

  return nextHand
}

const hardRentalNames = [
  '白鯨',
  'ファニーゲーム',
  'ミッドサマー',
  'デスノート',
  'イカゲーム',
  '関心領域',
  'エスター',
  'ブゴニア',
  'バックルームズ',
  'セトカン',
]

const getHardMoves = (board, side) => {
  const searchBoard = board.filter(
    (piece) => !hardRentalNames.includes(piece.name)
  )

  return searchBoard
    .filter((piece) => (piece.side ?? 'player') === side)
    
    .filter((piece) => piece.name !== 'ウォーゲーム')
    .flatMap((piece) =>
      getLegalMoves(piece, searchBoard).map((move) => ({
        piece,
        move,
      }))
    )
}

const getHardDropMoves = (board, hand, side) => {
  const emptySquares = []

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (!board.some(
        (piece) => piece.row === row && piece.col === col
      )) {
        emptySquares.push({ row, col })
      }
    }
  }

  return hand
  .flatMap((piece, handIndex) =>
    hardRentalNames.includes(piece.name)
      ? []
      : 
      emptySquares.map((move) => ({
        piece: { ...piece, side },
        move,
        fromHand: true,
        handIndex,
      }))
    )
}

const searchHardPosition = (
  board,
  cpuHand,
  enemyHand,
  side,
  cpuSide,
  depth,
  alpha,
  beta
) => {
  if (depth === 0) {
    return evaluateHardBoard(
      board,
      cpuSide,
      cpuHand,
      enemyHand
    )
  }

  const isCpuTurn = side === cpuSide
  const hand = isCpuTurn ? cpuHand : enemyHand

  const moves = [
    ...getHardMoves(board, side),
    ...getHardDropMoves(board, hand, side),
  ]

  if (moves.length === 0) {
    return evaluateHardBoard(
      board,
      cpuSide,
      cpuHand,
      enemyHand
    )
  }

  let bestScore = isCpuTurn ? -Infinity : Infinity

  for (const choice of moves) {
    const capturedPieces = board.filter(
      (piece) =>
        piece.row === choice.move.row &&
        piece.col === choice.move.col
    )

    const afterMove = simulateHardMove(board, choice)

    const nextHand = simulateHardHand(
      hand,
      choice,
      capturedPieces
    )

    const nextCpuHand = isCpuTurn ? nextHand : cpuHand
    const nextEnemyHand = isCpuTurn ? enemyHand : nextHand
    const nextSide = isCpuTurn
      ? (cpuSide === 'player' ? 'opponent' : 'player')
      : cpuSide

    const score = searchHardPosition(
      afterMove,
      nextCpuHand,
      nextEnemyHand,
      nextSide,
      cpuSide,
      depth - 1,
      alpha,
      beta
    )

    if (isCpuTurn) {
      bestScore = Math.max(bestScore, score)
      alpha = Math.max(alpha, bestScore)
    } else {
      bestScore = Math.min(bestScore, score)
      beta = Math.min(beta, bestScore)
    }

    if (beta <= alpha) break
  }

  return bestScore
}

const chooseHardMove = (board, cpuHand, enemyHand) => {
  const cpuSide = playerSide === 'player' ? 'opponent' : 'player'

  const searchBoard = board.filter(
    (piece) => !hardRentalNames.includes(piece.name)
  )

  const cpuMoves = [
  ...getHardMoves(searchBoard, cpuSide),
  ...getHardDropMoves(searchBoard, cpuHand, cpuSide),
]

const searchDepth = 2

 let bestMove = null
let bestScore = -Infinity

cpuMoves.forEach((choice) => {
  const cpuCapturedPieces = searchBoard.filter(
  (piece) =>
    piece.row === choice.move.row &&
    piece.col === choice.move.col
)

const nextCpuHand = simulateHardHand(
  cpuHand,
  choice,
  cpuCapturedPieces
)

  const afterCpu = simulateHardMove(searchBoard, choice)
const enemySide = cpuSide === 'player' ? 'opponent' : 'player'

const score = searchHardPosition(
  afterCpu,
  nextCpuHand,
  enemyHand,
  enemySide,
  cpuSide,
  searchDepth - 1,
  -Infinity,
  Infinity
)

    if (
  score > bestScore ||
  (score === bestScore && Math.random() < 0.5)
) {
  bestScore = score
  bestMove = choice
}
  })

  return bestMove
}

const hardMove =
  cpuLevel === 'HARD'
    ? chooseHardMove(pieces, opponentHand, playerHand)
    : null

const cpuMove =
  cpuLevel === 'HARD'
    ? hardMove
    : cpuLevel === 'EASY'
    ? evaluatedMoves[Math.floor(Math.random() * evaluatedMoves.length)]
    : evaluatedTitanMoves.length > 0
      ? evaluatedTitanMoves[Math.floor(Math.random() * evaluatedTitanMoves.length)]
      : evaluatedWhaleMoves.length > 0
        ? evaluatedWhaleMoves[Math.floor(Math.random() * evaluatedWhaleMoves.length)]
        : cpuLevel === 'NORMAL' && escapeMoves.length > 0
          ? escapeMoves[Math.floor(Math.random() * escapeMoves.length)]
          : cpuLevel === 'NORMAL' && bestCaptureMoves.length > 0
            ? bestCaptureMoves[Math.floor(Math.random() * bestCaptureMoves.length)]
            : evaluatedCaptureMoves.length > 0
              ? evaluatedCaptureMoves[Math.floor(Math.random() * evaluatedCaptureMoves.length)]
              : evaluatedMoves[Math.floor(Math.random() * evaluatedMoves.length)]

const timer = setTimeout(() => {

  playSyogiSound()

  setPieces((currentPieces) => {

  if (cpuMove.piece.name === 'ミスト') {
  setMistMoveCount((count) => ({
  ...count,
  opponent: count.opponent + 1,
}))
}

if (cpuMove.fromHand) {
  setOpponentHand((hand) =>
    hand.filter((piece, index) =>
      index !== cpuMove.handIndex
    )
  )

  return [
    ...currentPieces,
    {
      ...cpuMove.piece,
      row: cpuMove.move.row,
      col: cpuMove.move.col,
      side: playerSide === 'player' ? 'opponent' : 'player',
    },
  ]
}

 const capturedPiece = currentPieces.find(
  (piece) =>
    
    piece.row === cpuMove.move.row &&
    piece.col === cpuMove.move.col &&
    !(piece.name === '白鯨' && piece.whaleHidden) &&
    !(cpuMove.piece.name === '白鯨' && cpuMove.piece.whaleHidden) &&
    (
      turn === 'funnyGame'
  ? (
      funnyGameTarget === 'own'
        ? (piece.side ?? 'player') === (cpuMove.piece.side ?? 'player')
        : (piece.side ?? 'player') !== (cpuMove.piece.side ?? 'player')
    )
   : (piece.side ?? 'player') !== (cpuMove.piece.side ?? 'player')
    ) &&
    !currentPieces.some((area) =>
      area.name === '関心領域' &&
      (
        (piece.row === area.row && piece.col === area.col) ||
        (piece.row === area.row - 1 && piece.col === area.col) ||
        (piece.row === area.row + 1 && piece.col === area.col) ||
        (piece.row === area.row && piece.col === area.col - 1) ||
        (piece.row === area.row && piece.col === area.col + 1)
      )
    )
)

  const cpuTrapCubeCaptured =
  capturedPiece?.name === 'CUBE' &&
  capturedPiece.col === trapCube

 if (capturedPiece?.name === 'タイタニック') {
  setResult(reverseWinCondition ? '勝利' : '敗北')
}

if (
  turn === 'funnyGame' &&
  capturedPiece &&
  capturedPiece.name !== 'ファニーゲーム'
) {
  setFunnyGameNextTarget((current) =>
    current === 'own' ? 'enemy' : 'own'
  )
}

  if (capturedPiece?.name === '国宝') {
  setOpponentHand((hand) => [
    ...hand,
    { ...capturedPiece, name: '吉沢亮', image: yoshizawa },
    { ...capturedPiece, name: '横浜流星', image: ryusei },
  ])
} else if (
  cpuMove.piece.name === 'ゾディアック' &&
  capturedPiece &&
  !cpuTrapCubeCaptured
) {
  setOpponentHand((hand) => [
    ...hand,
    capturedPiece,
  ])
}

let nextPieces = currentPieces
  .filter((piece) =>
    piece !== capturedPiece &&
    (!cpuTrapCubeCaptured || piece !== cpuMove.piece)
  )
  .map((piece) =>
    piece === cpuMove.piece
      ? {
          ...piece,
          row: cpuMove.move.row,
          col: cpuMove.move.col,
          absorbedMoves:
            piece.name === '武器人間' && capturedPiece
              ? [capturedPiece.name]
              : piece.absorbedMoves,
          ...(piece.name === 'ミミ' && cpuMove.move.row >= 6
            ? { name: 'サイコ・ゴアマン', image: psychoGoreman }
            : {}),
        }
      : piece
  )

const backroomsPortal = nextPieces.find(
  (piece) => piece.name === 'バックルームズ' && piece.warpZone
)

if (
  backroomsPortal &&
  backroomsPortal.warpZone.row === cpuMove.move.row &&
  backroomsPortal.warpZone.col === cpuMove.move.col
) {
  const emptySquares = []

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (!nextPieces.some((p) => p.row === r && p.col === c)) {
        emptySquares.push({ row: r, col: c })
      }
    }
  }

  if (emptySquares.length > 0) {
    const destination =
      emptySquares[Math.floor(Math.random() * emptySquares.length)]

    nextPieces = nextPieces.map((piece) =>
      (piece.side ?? 'player') === (cpuMove.piece.side ?? 'player') &&
      piece.row === cpuMove.move.row &&
      piece.col === cpuMove.move.col
        ? { ...piece, row: destination.row, col: destination.col }
        : piece
    )
  }
}

return nextPieces
})

setTurn(
  turn === 'funnyGame'
    ? playerSide
    : pieces.some((piece) => piece.name === 'ファニーゲーム')
      ? 'funnyGame'
      : playerSide
)
}, 1000)

return () => clearTimeout(timer)
}, [turn, screen, playerSide])

useEffect(() => {
  if (!roomId || screen !== 'game') return

  const channel = supabase
    .channel(`game-${roomId}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'game',
        filter: `room_id=eq.${roomId}`,
      },
      (payload) => {
 const gameState = payload.new.game_state
 if (gameState.spiderWebTraps !== undefined) {
  setSpiderWebTraps(gameState.spiderWebTraps)
  if (gameState.spiderWebTrappedPiece !== undefined) {
  setSpiderWebTrappedPiece(gameState.spiderWebTrappedPiece)
}
}
if (
  gameState.deloreanSignal !== undefined &&
  gameState.deloreanSignal !== deloreanSignalRef.current
) {
  deloreanSignalRef.current = gameState.deloreanSignal

 if (gameState.deloreanPlayerSide !== playerSide) {
  setShowDeloreanVideo(true)
}
}

if (gameState.gameEnded && gameState.winnerSide) {
  setResult(gameState.winnerSide === playerSide ? '勝利' : '敗北')
  setPieces(gameState.pieces)
  setTurn(gameState.turn)

  return
}

if (gameState.gameEnded) {
  setPieces(initialPiecesRef.current)
setPlayerHand([])
setOpponentHand([])

setResult(null)
setRoomId(null)
setScreen('opening')
  return
}

 if (
  previousTurnRef.current !== null &&
  previousTurnRef.current !== gameState.turn &&
  gameState.playerSide !== playerSide
) {
  playSyogiSound()
}

previousTurnRef.current = gameState.turn

        setPieces(gameState.pieces)
        setLightsaberPosition(
  gameState.lightsaberPosition ?? { row: 3, col: 3 }
)
        setSelectedStage(gameState.stage)
        setTurn(gameState.turn)
        setShowTrex(gameState.showTrex ?? false)
        setTrexPosition(gameState.trexPosition ?? null)
        setJawsStartTime(gameState.jawsStartTime ?? null)
        setJawsAttackCell(gameState.jawsAttackCell ?? null)
        setJawsTrapCell(gameState.jawsTrapCell ?? null)
        setJawsOpponentTrapCell(gameState.jawsOpponentTrapCell ?? null)
        setJawsBlood(gameState.jawsBlood ?? [])
        setMistMoveCount(gameState.mistMoveCount ?? { player: 0, opponent: 0 })
        setFunnyGameNextTarget(gameState.funnyGameNextTarget ?? 'own')
        setSquidDoubleMoves(gameState.squidDoubleMoves ?? 0)
        setSquidGlassBridge(gameState.squidGlassBridge ?? null)
        setSquidDarumaPending(gameState.squidDarumaPending ?? false)
        setReverseWinCondition(gameState.reverseWinCondition ?? false)
 if (
  gameState.squidDarumaSignal !== undefined &&
  gameState.squidDarumaSignal !== squidDarumaSignalRef.current
) {
  setSquidDarumaSignal(gameState.squidDarumaSignal)
  squidDarumaSignalRef.current = gameState.squidDarumaSignal

  if (gameState.playerSide !== playerSide) {
    setShowSquidDarumaVideo(true)
  }
}
        
        if (playerSide === 'player') {
  setPlayerHand(gameState.playerHand ?? [])
  setOpponentHand(gameState.opponentHand ?? [])
} else {
  setPlayerHand(gameState.opponentHand ?? [])
  setOpponentHand(gameState.playerHand ?? [])
}

if (gameState.playerCount === 2) {
  setOnlineScreen(false)

  if (
    gameState.stage === 'ジュラシック・パーク' &&
    !jurassicMusicPlayedRef.current
  ) {
    jurassicMusicPlayedRef.current = true
    playJurassicMusic()
  }

  if (
  gameState.stage === 'バック・トゥ・ザ・フューチャー' &&
  !backToTheFutureMusicPlayedRef.current
) {
  backToTheFutureMusicPlayedRef.current = true
  playBackToTheFutureMusic()
}

if (
  gameState.stage === 'スター・ウォーズ' &&
  !starWarsMusicPlayedRef.current
) {
  starWarsMusicPlayedRef.current = true
  playStarWarsMusic()
}

if (
  gameState.stage === 'ジョーズ' &&
  !jawsMusicPlayedRef.current
) {
  jawsMusicPlayedRef.current = true
  playJawsMusic()
}

if (
  gameState.stage === 'スパイダーマン' &&
  !spiderManMusicPlayedRef.current
) {
  spiderManMusicPlayedRef.current = true
  playSpiderManMusic()
}

if (
  gameState.stage === 'ユニバステージ' &&
  !universalMusicPlayedRef.current
) {
  universalMusicPlayedRef.current = true
  playUniversalMusic()
}

}
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}, [roomId, screen, playerSide])

  const [selectedPiece, setSelectedPiece] = useState(null)
  const [playerHand, setPlayerHand] = useState([])
  const [opponentHand, setOpponentHand] = useState([])
  const [funnyGameNextTarget, setFunnyGameNextTarget] = useState(null)
  const [midsummerSacrificeMode, setMidsummerSacrificeMode] = useState(false)
  const [squidDarumaUsed, setSquidDarumaUsed] = useState(false)
  const [squidTugUsed, setSquidTugUsed] = useState(false)
  const [squidBridgeUsed, setSquidBridgeUsed] = useState(false)
  const [squidDoubleMoves, setSquidDoubleMoves] = useState(0)
  const [squidBridgeSelectMode, setSquidBridgeSelectMode] = useState(false)
  const [squidTugSelectMode, setSquidTugSelectMode] = useState(false)
  const [showSquidDarumaVideo, setShowSquidDarumaVideo] = useState(false)
  const squidDarumaVideoRef = useRef(null)
  const [squidDarumaSignal, setSquidDarumaSignal] = useState(0)
  const [squidDarumaPending, setSquidDarumaPending] = useState(false)
  const [reverseWinCondition, setReverseWinCondition] = useState(false)
  const [deloreanUsed, setDeloreanUsed] = useState(false)
  const [showDeloreanVideo, setShowDeloreanVideo] = useState(false)
  const deloreanVideoRef = useRef(null)
  const deloreanAudioRef = useRef(new Audio(deloreanVideo))
  const deloreanSignalRef = useRef(0)
  const squidDarumaSignalRef = useRef(0)
  const [squidGlassBridge, setSquidGlassBridge] = useState(null)
  const syogiAudio = useRef(new Audio(syogiSound))
  const jurassicMusicPlayedRef = useRef(false)
  const backToTheFutureMusicPlayedRef = useRef(false)
  const starWarsMusicPlayedRef = useRef(false)
  const universalMusicPlayedRef = useRef(false)
  const universalAudioRef = useRef(null)
  const jawsMusicPlayedRef = useRef(false)
  const spiderManMusicPlayedRef = useRef(false)
  const jurassicAudioRef = useRef(null)
  const backToTheFutureAudioRef = useRef(null)
  const starWarsAudioRef = useRef(null)
  const jawsAudioRef = useRef(null)
  const spiderManAudioRef = useRef(null)
  const [stageTapCount, setStageTapCount] = useState(0)
  const [showTrex, setShowTrex] = useState(false)
  const [trexPosition, setTrexPosition] = useState(null)
  const [clerkTalkCount, setClerkTalkCount] = useState(0)
  const [clerkBCount, setClerkBCount] = useState(0)
  const [showSetokanConfirm, setShowSetokanConfirm] = useState(false)
  const jawsFinRef = useRef(null)
  const jawsAttackLockRef = useRef(false)
  const [jawsBlood, setJawsBlood] = useState([])
  const [jawsAttackCell, setJawsAttackCell] = useState(null)
  const [jawsTrapCell, setJawsTrapCell] = useState([])
  const [jawsOpponentTrapCell, setJawsOpponentTrapCell] = useState([])
  const [jawsStartTime, setJawsStartTime] = useState(null)
  const [jawsAnimationDelay, setJawsAnimationDelay] = useState('0s')
  const [spiderWebTraps, setSpiderWebTraps] = useState({
  player: [],
  opponent: [],
})
const [spiderWebTrappedPiece, setSpiderWebTrappedPiece] = useState(null)
  const [lightsaberPosition, setLightsaberPosition] = useState({ row: 3, col: 3 })

const playSyogiSound = () => {
  syogiAudio.current.currentTime = 0
  syogiAudio.current.play()
}

const previousPiecesRef = useRef(null)
const previousTurnRef = useRef(null)

const squidDarumaAudioRef = useRef(new Audio(squidDarumaVideo))

  const getLegalMoves = (piece, pieces) => {
  if (!piece) return []
 if (piece.name === 'エスター') {
  return (piece.estherMoves || []).filter(
    (move) =>
      move.row >= 0 && move.row < 9 &&
      move.col >= 0 && move.col < 9 &&
      !pieces.some(
        (p) =>
          p.row === move.row &&
          p.col === move.col
      )
  )
}
    if (piece.name === '関心領域') return []
if (piece.name === 'ミッドサマー') {
  if (!piece.inheritedMoves) return []

  const inheritedPiece = {
    ...piece.inheritedMoves,
    row: piece.row,
    col: piece.col,
    side: piece.side,
  }

  return getLegalMoves(
    inheritedPiece,
    pieces.filter((p) => p !== piece)
  )
}
  if (piece.name === 'ファニーゲーム') {
  const direction = piece.side === 'opponent' ? -1 : 1

  const moves = [
    [-1, 0, 1],
    [0, 1, 2],
    [0, -1, 1],
    [1, 0, 2],
    [1, 1, 3],
    [1, -1, 1],
    [-1, 1, 1],
    [-1, -1, 2],
  ]

  const results = []

  for (const [dr, dc, distance] of moves) {
    const row = piece.row + dr * direction * distance
    const col = piece.col + dc * distance

    if (
      row >= 0 && row < 9 &&
      col >= 0 && col < 9
    ) {
      results.push({ row, col })
    }

    for (let step = 1; step < distance; step++) {
      const checkRow = piece.row + dr * direction * step
      const checkCol = piece.col + dc * step

      const target = pieces.find(
        (p) =>
          p.row === checkRow &&
          p.col === checkCol &&
          !(p.name === '白鯨' && p.whaleHidden)
      )

      if (target) {
        results.push({ row: checkRow, col: checkCol })
        break
      }
    }
  }

  return results
}

    if (piece.name === 'CUBE') {
    const move = {
  row: piece.row + (piece.side === 'opponent' ? 1 : -1),
  col: piece.col,
}

    if (
      move.row >= 0 &&
      !pieces.some(
        (p) =>
          p.row === move.row &&
          p.col === move.col &&
        (p.side ?? 'player') === (piece.side ?? 'player') &&
!(p.name === '白鯨' && p.whaleHidden)
      )
    ) {
      return [move]
    }

    return []
  }

  if (piece.name === 'デスノート') {
  const move = {
    row: piece.row + (piece.side === 'opponent' ? 1 : -1),
    col: piece.col,
  }

  if (
    move.row >= 0 &&
    !pieces.some(
      (p) =>
        p.row === move.row &&
        p.col === move.col &&
        (p.side ?? 'player') === (piece.side ?? 'player') &&
        !(p.name === '白鯨' && p.whaleHidden)
    )
  ) {
    return [move]
  }

  return []
}

  if (piece.name === 'タイタニック') {
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1],
    ]

    return directions
      .map(([dr, dc]) => ({
        row: piece.row + dr,
        col: piece.col + dc,
      }))
      .filter(
  (move) =>
    move.row >= 0 &&
    move.row < 9 &&
    move.col >= 0 &&
    move.col < 9 &&
    !pieces.some(
  (p) =>
    p.row === move.row &&
    p.col === move.col &&
   (p.side ?? 'player') === (piece.side ?? 'player') &&
!(p.name === '白鯨' && p.whaleHidden)
)
)
  }

  if (piece.name === '国宝') {
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1],
    ]

    const moves = []

    directions.forEach(([dr, dc]) => {
      let row = piece.row + dr
      let col = piece.col + dc

      while (row >= 0 && row < 9 && col >= 0 && col < 9) {
        const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

        if (target) {
  if ((target.side ?? 'player') !== (piece.side ?? 'player')) {
    moves.push({ row, col })
  }
  break
}

        moves.push({ row, col })

        row += dr
        col += dc
      }
    })

    return moves
  }

    if (piece.name === '吉沢亮' || piece.name === '横浜流星') {
    const directions =
      piece.name === '吉沢亮'
        ? [[-1, 0], [1, 0], [0, -1], [0, 1]]
        : [[-1, -1], [-1, 1], [1, -1], [1, 1]]

    const moves = []

    for (const [dr, dc] of directions) {
      let row = piece.row + dr
      let col = piece.col + dc

      while (row >= 0 && row < 9 && col >= 0 && col < 9) {
        const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

        if (target) {
          if (
            (target.side ?? 'player') !==
            (piece.side ?? 'player')
          ) {
            moves.push({ row, col })
          }
          break
        }

        moves.push({ row, col })
        row += dr
        col += dc
      }
    }

    return moves
  }

    if (piece.name === 'サスペリア') {
    const directions = [
      [-2, -2], [-2, -1], [-2, 0], [-2, 1], [-2, 2],
      [-1, -2],                             [-1, 2],
      [0, -2],                               [0, 2],
      [1, -2],                               [1, 2],
      [2, -2],  [2, -1],  [2, 0],  [2, 1],  [2, 2],
    ]

    return directions
      .map(([dr, dc]) => ({
        row: piece.row + dr,
        col: piece.col + dc,
      }))
      .filter(
        (move) =>
          move.row >= 0 &&
          move.row < 9 &&
          move.col >= 0 &&
          move.col < 9 &&
          !pieces.some(
            (p) =>
              p.row === move.row &&
              p.col === move.col &&
              (p.side ?? 'player') === (piece.side ?? 'player')&& !(p.name === '白鯨' && p.whaleHidden)
          )
      )
  }
  
      if (piece.name === '羅生門') {
    let direction = piece.direction

    if (piece.row === 0) {
      direction = 1
    }

    if (piece.row === 8) {
      direction = -1
    }

    const moves = []
    let row = piece.row + direction

    while (row >= 0 && row < 9) {
      const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === piece.col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

      if (target) {
        if (
          (target.side ?? 'player') !==
          (piece.side ?? 'player')
        ) {
          moves.push({ row, col: piece.col, direction })
        }
        break
      }

      moves.push({ row, col: piece.col, direction })
      row += direction
    }

    return moves
  }

  if (piece.name === 'セトカン') {
  const directions = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [-1, 1], [1, -1], [1, 1],
  ]

  const moves = []

  for (const [dr, dc] of directions) {
    let row = piece.row + dr
    let col = piece.col + dc

    while (row >= 0 && row < 9 && col >= 0 && col < 9) {
      const target = pieces.find(
        (p) =>
          p.row === row &&
          p.col === col &&
          !(p.name === '白鯨' && p.whaleHidden)
      )

      if (target) {
        if (
          (target.side ?? 'player') !==
          (piece.side ?? 'player')
        ) {
          moves.push({ row, col })
        }
        break
      }

      moves.push({ row, col })
      row += dr
      col += dc
    }
  }

  return moves
}

  if (piece.name === 'サイコ・ゴアマン') {
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ]

  const moves = []

  for (const [dr, dc] of directions) {
    let row = piece.row + dr
    let col = piece.col + dc

    while (row >= 0 && row < 9 && col >= 0 && col < 9) {
      const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

      if (target) {
        if (
          (target.side ?? 'player') !==
          (piece.side ?? 'player')
        ) {
          moves.push({ row, col })
        }
        break
      }

      moves.push({ row, col })
      row += dr
      col += dc
    }
  }

  return moves
}

    if (piece.name === 'ミミ') {
    const direction = piece.side === 'opponent' ? 1 : -1

    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, 0],
    ]

    return directions
      .map(([dr, dc]) => ({
        row: piece.row + dr * direction,
        col: piece.col + dc,
      }))
      .filter(
        (move) =>
          move.row >= 0 &&
          move.row < 9 &&
          move.col >= 0 &&
          move.col < 9 &&
          !pieces.some(
            (p) =>
              p.row === move.row &&
              p.col === move.col &&
              (p.side ?? 'player') === (piece.side ?? 'player')&& !(p.name === '白鯨' && p.whaleHidden)
          )
      )
  }

if (piece.name === 'ウォーゲーム') {
  const nearbyPieces = pieces.filter(
    (p) =>
      Math.abs(p.row - piece.row) <= 1 &&
      Math.abs(p.col - piece.col) <= 1 &&
      p !== piece
  )

  const side = piece.side ?? 'player'
  const direction = side === 'player' ? -1 : 1

  const abilityMoves = {}

  // 基本能力
  abilityMoves['基本'] = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ]

  nearbyPieces.forEach((nearby) => {
    let moves = []

    // CUBE
    if (nearby.name === 'CUBE') {
      moves = [[direction * 2, 0]]
    }

    // 国宝
    if (nearby.name === '国宝') {
      moves = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
        [-2, -2], [-2, 0], [-2, 2],
        [0, -2],           [0, 2],
        [2, -2],  [2, 0],  [2, 2],
      ]
    }

    // 羅生門
    if (nearby.name === '羅生門') {
      moves = [
        [direction, 0],
        [direction * 2, 0],
      ]
    }

    // サスペリア
    if (nearby.name === 'サスペリア') {
      moves = [
        [-2, -2], [-2, 0], [-2, 2],
        [0, -2],           [0, 2],
        [2, -2],  [2, 0],  [2, 2],
      ]
    }

    // ゾディアック
    if (nearby.name === 'ゾディアック') {
      moves = [
        [direction, 0],
        [0, -1],
        [0, 1],
      ]
    }

    // ミミ
    if (nearby.name === 'ミミ') {
      moves = [
        [direction, -1],
        [direction, 0],
        [direction, 1],
        [0, -1],
        [0, 1],
        [-direction, 0],
      ]
    }

    // ミスト
    if (nearby.name === 'ミスト') {
      moves = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
      ]
    }

    // タイタニック
    if (nearby.name === 'タイタニック') {
      moves = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
      ]
    }

    // サイコ・ゴアマン
    if (nearby.name === 'サイコ・ゴアマン') {
      moves = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
        [-2, -2], [-2, 0], [-2, 2],
        [0, -2],           [0, 2],
        [2, -2],  [2, 0],  [2, 1],
      ]
    }

    if (moves.length > 0) {
      abilityMoves[nearby.name] = moves
    }
  })

  // 周囲にいる駒の能力だけを候補にする
  const nearbyAbilities = Object.keys(abilityMoves).filter(
    (ability) => ability !== '基本'
  )

  // 周囲に能力を持つ駒がいなければ基本能力
  const selectedAbility =
    nearbyAbilities.length > 0
      ? nearbyAbilities[
          Math.floor(Math.random() * nearbyAbilities.length)
        ]
      : '基本'

  const selectedMoves = abilityMoves[selectedAbility]

  // 選ばれた能力の合法手だけ返す
  return selectedMoves
    .map(([dr, dc]) => ({
      row: piece.row + dr,
      col: piece.col + dc,
    }))
    .filter(
      (move) =>
        move.row >= 0 &&
        move.row < 9 &&
        move.col >= 0 &&
        move.col < 9 &&
        !pieces.some(
          (p) =>
            p.row === move.row &&
            p.col === move.col &&
            (p.side ?? 'player') === side&& !(p.name === '白鯨' && p.whaleHidden)
        )
    )
}

  if (piece.name === 'ミスト') {
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ]

  return directions
    .map(([dr, dc]) => ({
      row: piece.row + dr,
      col: piece.col + dc,
    }))
    .filter(
      (move) =>
        move.row >= 0 &&
        move.row < 9 &&
        move.col >= 0 &&
        move.col < 9 &&
        !pieces.some(
          (p) =>
            p.row === move.row &&
            p.col === move.col &&
            (p.side ?? 'player') === (piece.side ?? 'player') &&
!(p.name === '白鯨' && p.whaleHidden)
        )
    )
}

if (piece.name === '白鯨') {
  const direction = piece.side === 'opponent' ? 1 : -1

  const moves = piece.whaleHidden
    ? [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
      ]
    : [
        [direction, 0],
        [direction, -1],
        [direction, 1],
      ]

  return moves
    .map(([dr, dc]) => ({
      row: piece.row + dr,
      col: piece.col + dc,
    }))
 .filter(
  (move) =>
    move.row >= 0 &&
    move.row < 9 &&
    move.col >= 0 &&
    move.col < 9 &&
    (
      piece.whaleHidden ||
      !pieces.some(
        (p) =>
          p.row === move.row &&
          p.col === move.col &&
          (p.side ?? 'player') === (piece.side ?? 'player') &&
          !(p.name === '白鯨' && p.whaleHidden)
      )
    )
)
}

if (piece.name === 'ゾディアック') {
  const direction = piece.side === 'opponent' ? 1 : -1

  const directions = [
  [direction, 0],
  [0, -1],
  [0, 1],
  [direction * 2, -2],
  [direction * 2, 2],
]

  return directions
    .map(([dr, dc]) => ({
      row: piece.row + dr,
      col: piece.col + dc,
    }))
    .filter(
      (move) =>
        move.row >= 0 &&
        move.row < 9 &&
        move.col >= 0 &&
        move.col < 9 &&
        !pieces.some(
          (p) =>
            p.row === move.row &&
            p.col === move.col &&
            (p.side ?? 'player') === (piece.side ?? 'player') &&
!(p.name === '白鯨' && p.whaleHidden)
        )
    )
}



if (piece.name === '武器人間') {
  const absorbedMove = piece.absorbedMoves?.[0]

  if (absorbedMove === 'CUBE') {
  const direction = piece.side === 'opponent' ? 1 : -1
  const row = piece.row + direction
  const col = piece.col

  if (
    row >= 0 &&
    row < 9 &&
    !pieces.some(
      (p) =>
        p.row === row &&
        p.col === col &&
        (p.side ?? 'player') === (piece.side ?? 'player')&& !(p.name === '白鯨' && p.whaleHidden)
    )
  ) {
    return [{ row, col }]
  }

  return []
}


if (absorbedMove === 'ミミ') {
  const direction = piece.side === 'opponent' ? 1 : -1

  const moves = [
    { row: piece.row + direction, col: piece.col },
    { row: piece.row, col: piece.col - 1 },
    { row: piece.row, col: piece.col + 1 },
    { row: piece.row - direction, col: piece.col - 1 },
    { row: piece.row - direction, col: piece.col },
    { row: piece.row - direction, col: piece.col + 1 },
  ]

  return moves.filter(
    ({ row, col }) =>
      row >= 0 &&
      row < 9 &&
      col >= 0 &&
      col < 9 &&
      !pieces.some(
        (p) =>
          p.row === row &&
          p.col === col &&
          (p.side ?? 'player') === (piece.side ?? 'player')&& !(p.name === '白鯨' && p.whaleHidden)
      )
  )
}


if (absorbedMove === 'サイコ・ゴアマン') {
  const directions = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [-1, 1], [1, -1], [1, 1],
  ]

  const moves = []

  for (const [dr, dc] of directions) {
    let row = piece.row + dr
    let col = piece.col + dc

    while (row >= 0 && row < 9 && col >= 0 && col < 9) {
      const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

      if (target) {
        if (
          (target.side ?? 'player') !==
          (piece.side ?? 'player')
        ) {
          moves.push({ row, col })
        }
        break
      }

      moves.push({ row, col })
      row += dr
      col += dc
    }
  }

  return moves
}


  if (absorbedMove === 'ゾディアック') {
    const direction = piece.side === 'opponent' ? 1 : -1

    const directions = [
      [direction, 0],
      [0, -1],
      [0, 1],
      [direction * 2, -2],
      [direction * 2, 2],
    ]

    return directions
      .map(([dr, dc]) => ({
        row: piece.row + dr,
        col: piece.col + dc,
      }))
      .filter(
        (move) =>
          move.row >= 0 &&
          move.row < 9 &&
          move.col >= 0 &&
          move.col < 9 &&
          !pieces.some(
            (p) =>
              p.row === move.row &&
              p.col === move.col &&
              (p.side ?? 'player') === (piece.side ?? 'player')&& !(p.name === '白鯨' && p.whaleHidden)
          )
      )
  }


  
  if (absorbedMove === '吉沢亮') {
    const directions = [
      [-1, 0], [1, 0], [0, -1], [0, 1],
    ]

    const moves = []

    for (const [dr, dc] of directions) {
      let row = piece.row + dr
      let col = piece.col + dc

      while (row >= 0 && row < 9 && col >= 0 && col < 9) {
        const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

        if (target) {
          if (
            (target.side ?? 'player') !==
            (piece.side ?? 'player')
          ) {
            moves.push({ row, col })
          }
          break
        }

        moves.push({ row, col })
        row += dr
        col += dc
      }
    }

    return moves
  }

  
  if (absorbedMove === '横浜流星') {
    const directions = [
      [-1, -1], [-1, 1], [1, -1], [1, 1],
    ]

    const moves = []

    for (const [dr, dc] of directions) {
      let row = piece.row + dr
      let col = piece.col + dc

      while (row >= 0 && row < 9 && col >= 0 && col < 9) {
        const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

        if (target) {
          if (
            (target.side ?? 'player') !==
            (piece.side ?? 'player')
          ) {
            moves.push({ row, col })
          }
          break
        }

        moves.push({ row, col })
        row += dr
        col += dc
      }
    }

    return moves
  }



  if (absorbedMove === '羅生門') {
    const direction =
      piece.row === 0
        ? 1
        : piece.row === 8
        ? -1
        : piece.direction ?? -1

    const moves = []
    let row = piece.row + direction

    while (row >= 0 && row < 9) {
      const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

      if (target) {
        if (
          (target.side ?? 'player') !==
          (piece.side ?? 'player')
        ) {
          moves.push({ row, col: piece.col, direction })
        }
        break
      }

      moves.push({ row, col: piece.col, direction })
      row += direction
    }

    return moves
  }

  if (absorbedMove === '国宝') {
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1],
    ]

    const moves = []

    for (const [dr, dc] of directions) {
      let row = piece.row + dr
      let col = piece.col + dc

      while (row >= 0 && row < 9 && col >= 0 && col < 9) {
        const target = pieces.find(
  (p) =>
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden)
)

        if (target) {
          if (
            (target.side ?? 'player') !==
            (piece.side ?? 'player')
          ) {
            moves.push({ row, col })
          }
          break
        }

        moves.push({ row, col })
        row += dr
        col += dc
      }
    }

    return moves
  }

    if (absorbedMove === 'サスペリア') {
    const moves = []

    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        if (
          Math.abs(dr) === 2 ||
          Math.abs(dc) === 2
        ) {
          const row = piece.row + dr
          const col = piece.col + dc

          if (
            row >= 0 &&
            row < 9 &&
            col >= 0 &&
            col < 9 &&
            !pieces.some(
              (p) =>
                p.row === row &&
                p.col === col &&
                (p.side ?? 'player') === (piece.side ?? 'player') &&
!(p.name === '白鯨' && p.whaleHidden)
            )
          ) {
            moves.push({ row, col })
          }
        }
      }
    }

    return moves
  }

  const directions = [
    [-1, -1], [-1, 1],
    [1, -1],  [1, 1],
    ...(absorbedMove === 'ミスト'
      ? [
          [-1, 0], [1, 0],
          [0, -1], [0, 1],
        ]
      : []),
  ]

  return directions
    .map(([dr, dc]) => ({
      row: piece.row + dr,
      col: piece.col + dc,
    }))
    .filter(
      (move) =>
        move.row >= 0 &&
        move.row < 9 &&
        move.col >= 0 &&
        move.col < 9 &&
        !pieces.some(
          (p) =>
            p.row === move.row &&
            p.col === move.col &&
(
  (p.side ?? 'player') === (piece.side ?? 'player')&& !(p.name === '白鯨' && p.whaleHidden)
)
        )
    )
}

  return []
}
  
  const [pieces, setPieces] = useState([
  { name: 'ミスト', image: mist, row: 8, col: 0 },
  { name: '羅生門', image: rashomon, row: 8, col: 1, direction: -1 },

  { name: 'ウォーゲーム', image: warGame, row: 8, col: 2 },
  { name: '武器人間', image: weaponHuman, row: 8, col: 3, absorbedMoves: [] },
  { name: 'タイタニック', image: titanic, row: 8, col: 4, side: 'player' },
  { name: '国宝', image: kokuhou, row: 8, col: 5 },
  { name: 'ウォーゲーム', image: warGame, row: 8, col: 6 },
  { name: 'サスペリア', image: suspiria, row: 8, col: 7 },
  { name: 'ゾディアック', image: zodiac, row: 8, col: 8 },

  { name: 'ミミ', image: mimi, row: 7, col: 4, side: 'player' },

  { name: 'CUBE', image: cube, row: 6, col: 0 },
  { name: 'CUBE', image: cube, row: 6, col: 1 },
  { name: 'CUBE', image: cube, row: 6, col: 2 },
  { name: 'CUBE', image: cube, row: 6, col: 3 },
  { name: 'CUBE', image: cube, row: 6, col: 4 },
  { name: 'CUBE', image: cube, row: 6, col: 5 },
  { name: 'CUBE', image: cube, row: 6, col: 6 },
  { name: 'CUBE', image: cube, row: 6, col: 7 },
  { name: 'CUBE', image: cube, row: 6, col: 8 },
    { name: 'ミスト', image: mist, row: 0, col: 0, side: 'opponent' },
  { name: '羅生門', image: rashomon, row: 0, col: 1, side: 'opponent', direction: 1 },
  { name: 'ウォーゲーム', image: warGame, row: 0, col: 2, side: 'opponent' },
  { name: '武器人間', image: weaponHuman, row: 0, col: 3, side: 'opponent', absorbedMoves: [] },
  { name: 'タイタニック', image: titanic, row: 0, col: 4, side: 'opponent' },
  { name: '国宝', image: kokuhou, row: 0, col: 5, side: 'opponent' },
  { name: 'ウォーゲーム', image: warGame, row: 0, col: 6, side: 'opponent' },
  { name: 'サスペリア', image: suspiria, row: 0, col: 7, side: 'opponent' },
  { name: 'ゾディアック', image: zodiac, row: 0, col: 8, side: 'opponent' },

  { name: 'ミミ', image: mimi, row: 1, col: 4, side: 'opponent' },

  { name: 'CUBE', image: cube, row: 2, col: 0, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 1, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 2, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 3, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 4, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 5, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 6, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 7, side: 'opponent' },
  { name: 'CUBE', image: cube, row: 2, col: 8, side: 'opponent' },
])


const [showMovieNotes, setShowMovieNotes] = useState(false)
const [showWhiteWhale, setShowWhiteWhale] = useState(false)
const [showMidsummer, setShowMidsummer] = useState(false)
const [showSquidGame, setShowSquidGame] = useState(false)
const [showFunnyGame, setShowFunnyGame] = useState(false)
const [showUsogui, setShowUsogui] = useState(false)
const [showDNote, setShowDNote] = useState(false)
const [showDeathNoteBoard, setShowDeathNoteBoard] = useState(false)
const [deathNoteLetters, setDeathNoteLetters] = useState([])
const [deathNoteNames, setDeathNoteNames] = useState([])
const deathNoteCanvasRef = useRef(null)
const deathNoteStrokeTimerRef = useRef(null)
const [usedDeathNoteLetters, setUsedDeathNoteLetters] = useState([])
const [deathNoteSelected, setDeathNoteSelected] = useState([])
const [deathNoteTime, setDeathNoteTime] = useState(10)
const [deathNoteLocked, setDeathNoteLocked] = useState(false)
const [isDeathNoteDrawing, setIsDeathNoteDrawing] = useState(false)
const [deathNoteStroke, setDeathNoteStroke] = useState([])
const [deathNoteCharIndex, setDeathNoteCharIndex] = useState(0)
const [showInterestArea, setShowInterestArea] = useState(false)
const [showEsther, setShowEsther] = useState(false)
const [showBugonia, setShowBugonia] = useState(false)
const [showBackrooms, setShowBackrooms] = useState(false)
const [showNpcDialogue, setShowNpcDialogue] = useState(false)
const [showHamukappaDialogue, setShowHamukappaDialogue] = useState(false)
const [showMegaphoneDialogue, setShowMegaphoneDialogue] = useState(false)
const [showStageSelect, setShowStageSelect] = useState(false)
const [selectedStage, setSelectedStage] = useState('normal')
const [activeSharkAttack, setActiveSharkAttack] = useState(null)
useEffect(() => {
  if (selectedStage !== 'ジョーズ') {
    setActiveSharkAttack(null)
    return
  }

  const firstTimer = setTimeout(() => {
    setActiveSharkAttack(sharkAttack)

    setTimeout(() => {
      setActiveSharkAttack(null)
    }, 1000)
  }, 60000)

  const secondTimer = setTimeout(() => {
    setActiveSharkAttack(sharkAttack2)

    setTimeout(() => {
      setActiveSharkAttack(null)
    }, 1000)
  }, 120000)

  return () => {
    clearTimeout(firstTimer)
    clearTimeout(secondTimer)
  }
}, [selectedStage])

useEffect(() => {
  const generateTraps = async () => {
    if (!roomId || screen !== 'game') return
    if (selectedStage !== 'ジョーズ') return
    if (playerSide !== 'player') return
    if (jawsStartTime) return

    const startTime = Date.now()
    const emptySquares = []

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (!pieces.some(p => p.row === r && p.col === c)) {
          emptySquares.push({ row: r, col: c })
        }
      }
    }

    const traps = []

    while (traps.length < 10 && emptySquares.length > 0) {
      const index = Math.floor(Math.random() * emptySquares.length)
      traps.push(emptySquares.splice(index, 1)[0])
    }

    const myTraps = traps.slice(0, 5)
    const opponentTraps = traps.slice(5, 10)

    setJawsTrapCell(myTraps)
    setJawsOpponentTrapCell(opponentTraps)

    await syncJawsState(
      startTime,
      undefined,
      myTraps,
      opponentTraps
    )

    setJawsStartTime(startTime)
    setJawsAnimationDelay(
      `-${((Date.now() - startTime) % 13000) / 1000}s`
    )
  }

  generateTraps()
}, [roomId, screen, selectedStage, playerSide, jawsStartTime])


useEffect(() => {
  if (selectedStage !== 'ジュラシック・パーク') {
    setShowTrex(false)
    setTrexPosition(null)
    return
  }

  if (playerSide !== 'player') return

const timer = setTimeout(() => {
  if (!showTrex) {
    const nextPosition = {
      row: Math.floor(Math.random() * 7),
      col: Math.floor(Math.random() * 7)
    }

    setTrexPosition(nextPosition)
    setShowTrex(true)
    syncTrexState(true, nextPosition)
  } else {
    setShowTrex(false)
    setTrexPosition(null)
    syncTrexState(false, null)
  }
}, showTrex ? 1000 : 30000)

  return () => clearTimeout(timer)
}, [selectedStage, showTrex, playerSide])




useEffect(() => {
  if (
    selectedStage !== 'ジュラシック・パーク' ||
    !showTrex ||
    !trexPosition
  ) return


  const nextPieces = pieces.filter((piece) => {
    if (piece.name === 'タイタニック') return true

    const insideTrexArea =
      piece.row >= trexPosition.row &&
      piece.row <= trexPosition.row + 2 &&
      piece.col >= trexPosition.col &&
      piece.col <= trexPosition.col + 2

    return !insideTrexArea
  })

  if (nextPieces.length !== pieces.length) {
    setPieces(nextPieces)
    syncTrexState(true, trexPosition, nextPieces)
  }
}, [selectedStage, showTrex, trexPosition, pieces])

const checkDeathNoteStroke = (stroke) => {
  if (!stroke || stroke.length === 0) return false

  const char = Array.from(deathNoteNames[0]?.name || '')[deathNoteCharIndex]
  if (!char) return false

  const targetCanvas = document.createElement('canvas')
  const targetCtx = targetCanvas.getContext('2d')
  targetCanvas.width = 400
  targetCanvas.height = 600

  targetCtx.font = '900 300px sans-serif'
  targetCtx.textAlign = 'center'
  targetCtx.textBaseline = 'middle'
  targetCtx.strokeStyle = '#000'
  targetCtx.lineWidth = 5
  targetCtx.setLineDash([3, 8])
  targetCtx.strokeText(char, 200, 300)

  const traceCanvas = document.createElement('canvas')
  const traceCtx = traceCanvas.getContext('2d')
  traceCanvas.width = 400
  traceCanvas.height = 600

  traceCtx.strokeStyle = '#000'
  traceCtx.lineWidth = 14
  traceCtx.lineCap = 'round'
  traceCtx.lineJoin = 'round'

  stroke.forEach((line) => {
    if (line.length < 2) return

    traceCtx.beginPath()
    traceCtx.moveTo(line[0].x, line[0].y)

    line.slice(1).forEach((point) => {
      traceCtx.lineTo(point.x, point.y)
    })

    traceCtx.stroke()
  })

  const target = targetCtx.getImageData(0, 0, 400, 600).data
  const traced = traceCtx.getImageData(0, 0, 400, 600).data

  let total = 0
  let matched = 0

  for (let i = 3; i < target.length; i += 4) {
    if (target[i] > 0) {
      total++
      if (traced[i] > 0) matched++
    }
  }

  return total > 0 && matched / total >= 0.65
}

const createDeathNoteLetters = () => {
  const rentalNames = [
  '白鯨',
  'ファニーゲーム',
  'ミッドサマー',
  'デスノート',
  'イカゲーム',
  '関心領域',
  'エスター',
  'ブゴニア',
  'バックルームズ',
  'セトカン',
]
  const targetPieces = pieces.filter(
    (piece) =>
      !rentalNames.includes(piece.name) &&
      piece.name !== 'タイタニック'
  )

  const getDeathNoteName = (name) =>
    name === 'CUBE' ? 'キューブ' : name

  const letters = targetPieces
    .flatMap((piece) =>
      Array.from(getDeathNoteName(piece.name).replace(/・/g, '')).flatMap((char) =>
        piece.name === '国宝'
          ? Math.random() < 0.25 ? [char] : []
          : [char]
      )
    )
    .sort(() => Math.random() - 0.5)
  .slice(0, Math.ceil(pieces.reduce(
    (total, piece) => total + piece.name.replace(/・/g, '').length,
    0
  ) / 2))
  .map((char, index) => ({
    id: index,
    char,
  }))

  if (deathNoteLetters.length === 0) {
  setDeathNoteLetters(
    [...letters].sort(() => Math.random() - 0.5)
  )
  setUsedDeathNoteLetters([])
}

const randomPiece =
  targetPieces[Math.floor(Math.random() * targetPieces.length)]

setDeathNoteNames(
  randomPiece
    ? [{
        id: 0,
        name: getDeathNoteName(randomPiece.name).replace(/・/g, ''),
      }]
    : []
)
  setDeathNoteCharIndex(0)
  setDeathNoteTime(10)
}



  useEffect(() => {
  if (!showDeathNoteBoard) return
  if (turn !== 'player') return

if (deathNoteTime <= 0) {
  setShowDeathNoteBoard(false)
  

  const nextTurn =
    turn === 'player' ? 'opponent' : 'player'

  setTurn(
    pieces.some((piece) => piece.name === 'ファニーゲーム')
      ? 'funnyGame'
      : nextTurn
  )

  return
}

  const timer = setTimeout(() => {
    setDeathNoteTime((time) => time - 1)
  }, 1000)

  return () => clearTimeout(timer)
}, [showDeathNoteBoard, deathNoteTime, turn, pieces])
  


const [rentalCart, setRentalCart] = useState([])
const [rentedMovies, setRentedMovies] = useState([])
const [showRentalConfirm, setShowRentalConfirm] = useState(false)
const [rentalCompleted, setRentalCompleted] = useState(false)
const [clerkLineIndex, setClerkLineIndex] = useState(0)
const [showClerkDialogue, setShowClerkDialogue] = useState(false)
const [showBestMovies, setShowBestMovies] = useState(false)
const [bestMovieDetails, setBestMovieDetails] = useState([])
const [whaleHidden, setWhaleHidden] = useState(false)
const [whaleSurfaced, setWhaleSurfaced] = useState(false)
const [jawsProcessedAttack, setJawsProcessedAttack] = useState(null)



useEffect(() => {
  if (!showBestMovies || bestMovieDetails.length > 0) return

  let cancelled = false

  const loadBestMovies = async () => {
    const details = await Promise.all(
      bestMovies.map(async (title) => {
        try {
const searchTitle =
  bestMovieSearchTitles[title.trim()] || title.trim()

const response = await fetch(
  `/api/tmdb?query=${encodeURIComponent(searchTitle)}`
)
          const data = await response.json()
          const normalizedTitle = searchTitle.trim().toLowerCase()

const movie =
  data.results?.find(item =>
    item.title?.trim().toLowerCase() === normalizedTitle ||
    item.original_title?.trim().toLowerCase() === normalizedTitle
  ) || data.results?.[0]

          return {
            name: title.trim(),
            posterPath: movie?.poster_path || null,
            releaseDate: movie?.release_date || '',
            tmdbTitle: movie?.title || '',
            id: movie?.id || null,
          }
        } catch {
          return {
            name: title.trim(),
            posterPath: null,
            releaseDate: '',
            tmdbTitle: '',
            id: null,
          }
        }
      })
    )

    if (!cancelled) {
      setBestMovieDetails(details)
    }
  }

  loadBestMovies()

  return () => {
    cancelled = true
  }
}, [showBestMovies, bestMovieDetails.length])


const [selectedMovieYear, setSelectedMovieYear] = useState(2022)


const movieNotesByYear = {
  2022: movies2022,
  2023: movies2023,
  2024: movies2024,
  2025: movies2025,
  2026: movies2026,
}

const bestMovies = moviesBest.split('\n').filter(line => line.trim())
const bestMovieSearchTitles = {
  'オールド': 'Old',
  'バニラスカイ': 'Vanilla Sky',
  'パール': 'Pearl',
  'エクスマキナ': 'Ex Machina',
  '去年の冬、君と別れ': 'Last Winter, We Parted',
  'パーティーで女の子に話しかけるには': 'How to Talk to Girls at Parties',
  'きっとうまく行く': '3 Idiots',
  'グッドウィルハンティング': 'Good Will Hunting',
  '最強の二人': 'Intouchables',
  'パンズラビリンス': "Pan's Labyrinth",
  'ガールズインザベースメント': 'Girl in the Basement',
  'キューブ': 'Cube',
  'ゴーンガール': 'Gone Girl',
  'ミッドナイトエクスプレス': 'Midnight Express',
  'エスターファーストキル': 'Orphan: First Kill',
  'まったく同じ3人の他人': 'Three Identical Strangers',
  'ソルトバーン': 'Saltburn',
}


const initialPiecesRef = useRef(null)

if (initialPiecesRef.current === null) {
  initialPiecesRef.current = pieces
}

const createRentalHand = () => [
  ...(rentedMovies.includes('白鯨')
    ? [{ name: '白鯨', image: whiteWhale }]
    : []),
  ...(rentedMovies.includes('ファニーゲーム')
    ? [{ name: 'ファニーゲーム', image: funnyGame }]
    : []),
  ...(rentedMovies.includes('ミッドサマー')
    ? [{ name: 'ミッドサマー', image: midsummerPiece }]
    : []),
  ...(rentedMovies.includes('デスノート')
    ? [{ name: 'デスノート', image: deathNotePiece }]
    : []),
  ...(rentedMovies.includes('イカゲーム')
    ? [{ name: 'イカゲーム', image: squidGamePiece }]
    : []),
      ...(rentedMovies.includes('関心領域')
    ? [{ name: '関心領域', image: interestArea }]
    : []),
      ...(rentedMovies.includes('エスター')
    ? [{ name: 'エスター', image: esther }]
    : []),
      ...(rentedMovies.includes('ブゴニア')
    ? [{ name: 'ブゴニア', image: bugonia }]
    : []),
    ...(rentedMovies.includes('バックルームズ')
  ? [{ name: 'バックルームズ', image: backrooms }]
  : []),
...(rentedMovies.includes('セトカン')
  ? [{ name: 'セトカン', image: setokan }]
  : [])
]

const playJurassicMusic = () => {
  const audio = jurassicAudioRef.current
  if (!audio) return

  audio.muted = false
  audio.volume = 0.5

  audio.play().catch((error) => {
    console.log('音楽の再生に失敗:', error)
  })
}

const prepareJurassicMusic = () => {
  if (!jurassicAudioRef.current) {
    jurassicAudioRef.current = new Audio(jurassicMusic)
    jurassicAudioRef.current.loop = true
    jurassicAudioRef.current.volume = 0.5
  }

  const audio = jurassicAudioRef.current
  audio.muted = true

  audio.play().then(() => {
    audio.pause()
    audio.currentTime = 0
  
  }).catch((error) => {
    console.log('音声の準備に失敗:', error)
  })
}

const playBackToTheFutureMusic = () => {
  const audio = backToTheFutureAudioRef.current
  if (!audio) return

  audio.muted = false
  audio.volume = 0.5

  audio.play().catch((error) => {
    console.log('音楽の再生に失敗:', error)
  })
}

const prepareBackToTheFutureMusic = () => {
  if (!backToTheFutureAudioRef.current) {
    backToTheFutureAudioRef.current = new Audio(backToTheFutureMusic)
    backToTheFutureAudioRef.current.loop = true
    backToTheFutureAudioRef.current.volume = 0.5
  }

  const audio = backToTheFutureAudioRef.current
  audio.muted = true

  audio.play().then(() => {
    audio.pause()
    audio.currentTime = 0
  }).catch((error) => {
    console.log('音声の準備に失敗:', error)
  })
}


const playStarWarsMusic = () => {
  const audio = starWarsAudioRef.current
  if (!audio) return

  audio.muted = false
  audio.volume = 0.5

  audio.play().catch((error) => {
    console.log('音楽の再生に失敗:', error)
  })
}

const prepareStarWarsMusic = () => {
  if (!starWarsAudioRef.current) {
    starWarsAudioRef.current = new Audio(starWarsMusic)
    starWarsAudioRef.current.loop = true
    starWarsAudioRef.current.volume = 0.5
  }

  const audio = starWarsAudioRef.current
  audio.muted = true

  audio.play().then(() => {
    audio.pause()
    audio.currentTime = 0
  }).catch((error) => {
    console.log('音声の準備に失敗:', error)
  })
}

const playJawsMusic = () => {
  const audio = jawsAudioRef.current
  if (!audio) return

  audio.muted = false
  audio.volume = 0.5

  audio.play().catch((error) => {
    console.log('ジョーズのBGM再生に失敗:', error)
  })
}

const prepareJawsMusic = () => {
  if (!jawsAudioRef.current) {
    jawsAudioRef.current = new Audio(jawsMusic)
    jawsAudioRef.current.loop = true
    jawsAudioRef.current.volume = 0.5
  }

  const audio = jawsAudioRef.current
  audio.muted = true

return audio.play().then(() => {
  audio.pause()
  audio.currentTime = 0
}).catch(() => {})
}

const playSpiderManMusic = () => {
  const audio = spiderManAudioRef.current
  if (!audio) return

  audio.muted = false
  audio.volume = 0.5

  audio.play().catch((error) => {
    console.log('スパイダーマンのBGM再生に失敗:', error)
  })
}

const prepareSpiderManMusic = () => {
  if (!spiderManAudioRef.current) {
    spiderManAudioRef.current = new Audio(spiderManMusic)
    spiderManAudioRef.current.loop = true
    spiderManAudioRef.current.volume = 0.5
  }

  const audio = spiderManAudioRef.current
  audio.muted = true

  return audio.play().then(() => {
    audio.pause()
    audio.currentTime = 0
  }).catch(() => {})
}

const playUniversalMusic = () => {
  const audio = universalAudioRef.current
  if (!audio) return

  audio.muted = false
  audio.volume = 0.5

  audio.play().catch((error) => {
    console.log('ユニバのBGM再生に失敗:', error)
  })
}

const prepareUniversalMusic = () => {
  if (!universalAudioRef.current) {
    universalAudioRef.current = new Audio(universalMusic)
    universalAudioRef.current.loop = true
    universalAudioRef.current.volume = 0.5
  }

  const audio = universalAudioRef.current
  audio.muted = true

  return audio.play().then(() => {
    audio.pause()
    audio.currentTime = 0
  }).catch(() => {})
}



const createRoom = async () => {
  prepareJurassicMusic()
  prepareBackToTheFutureMusic()
  prepareStarWarsMusic()
  prepareJawsMusic()
  prepareSpiderManMusic()
  prepareUniversalMusic()
  const newRoomId = Math.floor(100000 + Math.random() * 900000).toString()

const newTrapCube = Math.floor(Math.random() * 9)
const newOpponentTrapCube = Math.floor(Math.random() * 9)

const emptySpiderWebCells = Array.from(
  { length: 81 },
  (_, i) => ({
    row: Math.floor(i / 9),
    col: i % 9,
  })
).filter(cell =>
  !pieces.some(p =>
    p.row === cell.row && p.col === cell.col
  )
)

const shuffledSpiderWebCells = [...emptySpiderWebCells]
  .sort(() => Math.random() - 0.5)

const newSpiderWebTraps = {
  player: selectedStage === 'スパイダーマン'
    ? shuffledSpiderWebCells.slice(0, 5)
    : [],
  opponent: selectedStage === 'スパイダーマン'
    ? shuffledSpiderWebCells.slice(5, 10)
    : [],
}

  const { error } = await supabase
    .from('game')
    .insert({
      room_id: newRoomId,
      game_state: {
  pieces,
  turn: 'player',
  playerSide: 'player',
  playerCount: 1,
  trapCube: newTrapCube,
  opponentTrapCube: newOpponentTrapCube,
  playerHand: createRentalHand(),
opponentHand: [],
mistMoveCount: {
  player: 0,
  opponent: 0,
},
spiderWebTraps: newSpiderWebTraps,
squidDarumaSignal: 0,
squidDarumaPending: false,
stage: selectedStage,
},
    })

  if (error) {
    alert(error.message)
    return
  }
  setTrapCube(newTrapCube)
  setOpponentTrapCube(newOpponentTrapCube)
  setRoomId(newRoomId)
  setSpiderWebTraps(newSpiderWebTraps)
  squidDarumaSignalRef.current = 0
setSquidDarumaSignal(0)
setSquidDarumaPending(false)
setShowSquidDarumaVideo(false)
  setSelectedStage(selectedStage)
  setPlayerHand(createRentalHand())
  setPlayerSide('player')
  setOnlineScreen(true)
  setScreen('game')
 
  
}

const joinRoom = async () => {
  prepareJurassicMusic()
  prepareBackToTheFutureMusic()
  prepareStarWarsMusic()
  await prepareJawsMusic()
  await prepareSpiderManMusic()
  await prepareUniversalMusic()
  if (!roomId) {
    alert('ルームIDを入力してください')
    return
  }

  const { data, error } = await supabase
  .from('game')
  .select('game_state')
  .eq('room_id', roomId)
  .limit(1)

  if (error || !data) {
  alert(error?.message || 'ルームが見つかりません')
  return
}

await supabase
  .from('game')
  .update({
    game_state: {
  ...data[0].game_state,
  playerCount: 2,
  opponentHand: createRentalHand(),
},
  })
  .eq('room_id', roomId)

  setOnlineScreen(false)

  setPieces(data[0].game_state.pieces)
setTurn(data[0].game_state.turn)
setPlayerHand(createRentalHand())
setTrapCube(data[0].game_state.opponentTrapCube)
setOpponentTrapCube(data[0].game_state.trapCube)
setOpponentHand(data[0].game_state.playerHand ?? [])
setJawsStartTime(data[0].game_state.jawsStartTime ?? null)
setJawsTrapCell(data[0].game_state.jawsTrapCell ?? null)
setSpiderWebTraps(data[0].game_state.spiderWebTraps ?? {
  player: [],
  opponent: [],
})
setSpiderWebTrappedPiece(
  data[0].game_state.spiderWebTrappedPiece ?? null
)
setJawsOpponentTrapCell(data[0].game_state.jawsOpponentTrapCell ?? null)
setSelectedStage(data[0].game_state.stage ?? 'normal')

setPlayerSide('opponent')
setScreen('game')

if (data[0].game_state.stage === 'ジュラシック・パーク') {
  playJurassicMusic()
}

if (data[0].game_state.stage === 'バック・トゥ・ザ・フューチャー') {
  playBackToTheFutureMusic()
}

if (data[0].game_state.stage === 'スター・ウォーズ') {
  playStarWarsMusic()
}

if (data[0].game_state.stage === 'ジョーズ') {
  playJawsMusic()
}

if (data[0].game_state.stage === 'スパイダーマン') {
  playSpiderManMusic()
}

if (data[0].game_state.stage === 'ユニバステージ') {
  playUniversalMusic()
}

}

const syncTrexState = async (
  nextShowTrex,
  nextTrexPosition,
  nextPieces = null
) => {
  if (!roomId || playerSide !== 'player') return

  const { data } = await supabase
    .from('game')
    .select('game_state')
    .eq('room_id', roomId)
    .single()

  if (!data) return

  await supabase
    .from('game')
    .update({
      game_state: {
        ...data.game_state,
showTrex: nextShowTrex,
trexPosition: nextTrexPosition,
...(nextPieces ? { pieces: nextPieces } : {})
      }
    })
    .eq('room_id', roomId)
}

const syncJawsState = async (
  nextJawsStartTime,
  nextJawsAttackCell,
  nextJawsTrapCell,
  nextJawsOpponentTrapCell,
nextJawsBlood,
nextSpiderWebTraps,
nextSpiderWebTrappedPiece
) => {
  if (!roomId) return

  const { data } = await supabase
    .from('game')
    .select('game_state')
    .eq('room_id', roomId)
    .single()

  if (!data) return

  await supabase
    .from('game')
    .update({
      game_state: {
        ...data.game_state,
        ...(nextJawsStartTime !== undefined && {
  jawsStartTime: nextJawsStartTime,
}),
                ...(nextJawsAttackCell !== undefined && {
          jawsAttackCell: nextJawsAttackCell,
        }),
        ...(nextJawsTrapCell !== undefined && {
          jawsTrapCell: nextJawsTrapCell,
        }),
        ...(nextJawsOpponentTrapCell !== undefined && {
  jawsOpponentTrapCell: nextJawsOpponentTrapCell,
}),
...(nextJawsBlood !== undefined && {
  jawsBlood: nextJawsBlood,
}),
...(nextSpiderWebTraps !== undefined && {
  spiderWebTraps: nextSpiderWebTraps,
}),
...(nextSpiderWebTrappedPiece !== undefined && {
  spiderWebTrappedPiece: nextSpiderWebTrappedPiece,
}),
      }
    })
    .eq('room_id', roomId)
}

const updateGameState = async (
  nextPieces,
  nextTurn,
  nextPlayerHand,
  nextMistMoveCount,
    gameEnded = false,
  winnerSide = null,
  nextFunnyGameNextTarget = funnyGameNextTarget,
nextSquidDarumaSignal = squidDarumaSignal,
nextSquidGlassBridge = squidGlassBridge,
nextSquidDarumaPending = squidDarumaPending,allowJawsUpdate = false
) => {
  if (!roomId) return

  const { data } = await supabase
    .from('game')
    .select('game_state')
    .eq('room_id', roomId)
    .single()

  if (!data) return

const currentState = data.game_state
if (
  !allowJawsUpdate &&
  currentState.turn !== turn &&
  !(turn === 'funnyGame' && currentState.turn === playerSide)
) return

let updatedPieces = nextPieces
let nextLightsaberPosition = currentState.lightsaberPosition ?? {
  row: 3,
  col: 3,
}

if (currentState.stage === 'スター・ウォーズ') {
  const directions = [
    { row: -1, col: 0 },
    { row: 1, col: 0 },
    { row: 0, col: -1 },
    { row: 0, col: 1 },
  ]

  const direction =
    directions[Math.floor(Math.random() * directions.length)]

  nextLightsaberPosition = {
    row: (nextLightsaberPosition.row + direction.row + 9) % 9,
    col: (nextLightsaberPosition.col + direction.col + 9) % 9,
  }

  const saberCells = []

  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      saberCells.push({
        row: (nextLightsaberPosition.row + r) % 9,
        col: (nextLightsaberPosition.col + c) % 9,
      })
    }
  }

  updatedPieces = nextPieces.filter((piece) => {
    if (piece.name === 'タイタニック') return true

    return !saberCells.some(
      (cell) => cell.row === piece.row && cell.col === piece.col
    )
  })
}

  await supabase
    .from('game')
    .update({
      game_state: {
        pieces: updatedPieces,
        lightsaberPosition: nextLightsaberPosition,
turn: nextTurn,
funnyGameNextTarget: nextFunnyGameNextTarget,
squidDoubleMoves,
squidDarumaSignal: nextSquidDarumaSignal,
squidGlassBridge: nextSquidGlassBridge,
squidDarumaPending: nextSquidDarumaPending,
reverseWinCondition,
stage: currentState.stage ?? 'normal',
jawsStartTime: currentState.jawsStartTime ?? null,
jawsAttackCell: currentState.jawsAttackCell ?? null,
jawsTrapCell: currentState.jawsTrapCell ?? null,
spiderWebTraps: currentState.spiderWebTraps ?? {
  player: [],
  opponent: [],
},
spiderWebTrappedPiece:
  currentState.spiderWebTrappedPiece ?? null,
jawsOpponentTrapCell: currentState.jawsOpponentTrapCell ?? null,
jawsBlood: currentState.jawsBlood ?? [],
mistMoveCount: nextMistMoveCount,
        trapCube: currentState.trapCube,
        opponentTrapCube: currentState.opponentTrapCube,
        gameEnded,
        winnerSide,
        playerSide,
        playerHand:
          playerSide === 'player'
            ? nextPlayerHand
            : currentState.playerHand ?? [],
        opponentHand:
          playerSide === 'opponent'
            ? nextPlayerHand
            : currentState.opponentHand ?? [],
      },
    })
    .eq('room_id', roomId)
}

const simulateDeloreanMoves = (initialPieces, initialTurn) => {
  let nextPieces = [...initialPieces]
  let nextTurn = initialTurn

  const starterPieces = [
    'ミスト',
    '羅生門',
    '武器人間',
    '国宝',
    'サスペリア',
    'ゾディアック',
    'ミミ',
    'CUBE',
  ]

  for (let i = 0; i < 20; i++) {
    const movablePieces = nextPieces.filter(
      (piece) =>
        starterPieces.includes(piece.name) &&
        (piece.side ?? 'player') === nextTurn
    )

    const moves = movablePieces.flatMap((piece) =>
      getLegalMoves(piece, nextPieces)
        .filter((move) => {
          const target = nextPieces.find(
            (p) => p.row === move.row && p.col === move.col
          )

          return !target || target.name !== 'タイタニック'
        })
        .map((move) => ({ piece, move }))
    )

if (moves.length > 0) {
  const capturingMoves = moves.filter(({ piece, move }) => {
    const target = nextPieces.find(
      (p) => p.row === move.row && p.col === move.col
    )

    return target &&
      (target.side ?? 'player') !== (piece.side ?? 'player') &&
      target.name !== 'タイタニック'
  })

  const availableMoves =
    capturingMoves.length > 0 ? capturingMoves : moves

  const choice =
    availableMoves[Math.floor(Math.random() * availableMoves.length)]

  const target = nextPieces.find(
    (piece) =>
      piece.row === choice.move.row &&
      piece.col === choice.move.col
  )

  if (target) {
    nextPieces = nextPieces.filter((piece) => piece !== target)
  }

  nextPieces = nextPieces.map((piece) =>
    piece === choice.piece
      ? { ...piece, row: choice.move.row, col: choice.move.col }
      : piece
  )
}

    nextTurn = nextTurn === 'player' ? 'opponent' : 'player'
  }

  return { pieces: nextPieces, turn: nextTurn }
}

 useEffect(() => {
  if (!roomId || screen !== 'game') return
  if (turn !== 'funnyGame') return
  const funnyGamePiece = pieces.find(
  (piece) => piece.name === 'ファニーゲーム'
)

if (!funnyGamePiece) return

if ((funnyGamePiece.side ?? 'player') !== playerSide) return

const funnyGameTarget =
  funnyGameNextTarget ??
  (Math.random() < 0.5 ? 'own' : 'enemy')

const moves = getLegalMoves(
  funnyGamePiece,
  pieces.filter(
    (p) => !(p.name === 'ミスト' && (p.side ?? 'player') === 'player')
  )
).map((move) => ({
  piece: funnyGamePiece,
  move,
}))

const safeMoves = moves.filter(({ piece, move }) => {
  const target = pieces.find(
    (p) =>
      p.row === move.row &&
      p.col === move.col &&
      !(p.name === '白鯨' && p.whaleHidden)
  )

  if (!target) return true
  if (target.name === 'ファニーゲーム') return false

  const sameSide =
    (target.side ?? 'player') === (piece.side ?? 'player')

  return funnyGameTarget === 'own' ? sameSide : !sameSide
})

const dangerousMoves = moves.filter(({ piece, move }) =>
  pieces.some((enemy) => {
    if (
      enemy.name === 'ファニーゲーム' ||
      (enemy.side ?? 'player') === (piece.side ?? 'player') ||
      (enemy.name === '白鯨' && enemy.whaleHidden)
    ) {
      return false
    }

    return getLegalMoves(enemy, pieces).some(
      (enemyMove) =>
        enemyMove.row === move.row &&
        enemyMove.col === move.col
    )
  })
)



const threatenedCpuPieces = cpuPieces.filter((piece) =>
  pieces.some((enemy) => {
    if (
      (enemy.side ?? 'player') === (piece.side ?? 'player') ||
      enemy.name === 'ファニーゲーム' ||
      (enemy.name === '白鯨' && enemy.whaleHidden)
    ) {
      return false
    }

    return getLegalMoves(enemy, pieces).some(
      (enemyMove) =>
        enemyMove.row === piece.row &&
        enemyMove.col === piece.col
    )
  })
)

const escapeMoves = safeMoves.filter(({ piece, move }) =>
  threatenedCpuPieces.includes(piece) &&
  !dangerousMoves.some(
    (danger) =>
      danger.piece === piece &&
      danger.move.row === move.row &&
      danger.move.col === move.col
  )
)

if (safeMoves.length === 0) {
  setTurn(playerSide)
  return
}

const preferredMoves =
  Math.random() < 0.2
    ? safeMoves
    : safeMoves.filter(({ piece, move }) =>
        !dangerousMoves.some(
          (danger) =>
            danger.piece === piece &&
            danger.move.row === move.row &&
            danger.move.col === move.col
        )
      )

const evaluatedMoves =
  preferredMoves.length > 0 ? preferredMoves : safeMoves


  const captureMoves = evaluatedMoves.filter(({ move }) =>
  pieces.some(
    (target) =>
      target.row === move.row &&
      target.col === move.col &&
      target.name !== 'ミスト' &&
      !(target.name === '白鯨' && target.whaleHidden)
  )
)

const funnyGameMove =
  captureMoves.length > 0
    ? captureMoves[Math.floor(Math.random() * captureMoves.length)]
    : evaluatedMoves[Math.floor(Math.random() * evaluatedMoves.length)]

    const timer = setTimeout(() => {
  playSyogiSound()

  const capturedPiece = pieces.find(
    (piece) =>
      piece.row === funnyGameMove.move.row &&
      piece.col === funnyGameMove.move.col &&
      !(piece.name === '白鯨' && piece.whaleHidden) &&
      (
        funnyGameTarget === 'own'
          ? (piece.side ?? 'player') === (funnyGamePiece.side ?? 'player')
          : (piece.side ?? 'player') !== (funnyGamePiece.side ?? 'player')
      )
  )

  const nextFunnyGameNextTarget =
  capturedPiece && capturedPiece.name !== 'ファニーゲーム'
    ? (funnyGameTarget === 'own' ? 'enemy' : 'own')
    : funnyGameTarget

const nextPieces = pieces
  .filter((piece) => piece !== capturedPiece)
  .map((piece) =>
    piece === funnyGamePiece
      ? {
          ...piece,
          row: funnyGameMove.move.row,
          col: funnyGameMove.move.col,
        }
      : piece
  )

setPieces(nextPieces)
setFunnyGameNextTarget(nextFunnyGameNextTarget)

const nextPlayerHand =
  capturedPiece?.name === '国宝'
    ? [
        ...playerHand,
        { ...capturedPiece, name: '吉沢亮', image: yoshizawa },
        { ...capturedPiece, name: '横浜流星', image: ryusei },
      ]
    : playerHand
updateGameState(
  nextPieces,
  playerSide === 'player' ? 'opponent' : 'player',
  nextPlayerHand,
  mistMoveCount,
  capturedPiece?.name === 'タイタニック' || darumaTitanicFell,
capturedPiece?.name === 'タイタニック'
  ? playerSide
  : darumaTitanicFell
    ? (playerSide === 'player' ? 'opponent' : 'player')
    : null,
  nextFunnyGameNextTarget
)

setTurn(playerSide === 'player' ? 'opponent' : 'player')

}, 1000)

return () => clearTimeout(timer)

}, [
  roomId,
  screen,
  playerSide,
  turn,
  pieces,
  funnyGameNextTarget,
  playerHand,
  mistMoveCount,
])

  return (
  <>

   <audio src={welcomeMusic} preload="auto" />

{result && (
  <div className="result-message">
    {result}
  </div>
)}

    {screen === 'opening' && (
  <div className="opening">
    <img src={logo} alt="映画将棋" />

    <div className="menu-gif-background">
  <img src={m2} alt="" />
  <img src={m3} alt="" />
  <img src={m4} alt="" />
  <img src={m5} alt="" />
  <img src={m6} alt="" />
</div>



 <div className="menu-buttons">
  <img src={menu1} alt="メニュー1" style={{ width: '180px', height: 'auto' }} onClick={() => setScreen('cpu-level')} />
  <img src={menu2} alt="メニュー2" style={{ width: '180px', height: 'auto' }} onClick={() => {
    setOnlineScreen(true)
    setScreen('online')
  }} />
  <img src={menu3} alt="メニュー3" style={{ width: '180px', height: 'auto' }} onClick={() => setScreen('piece-guide')} />

<img src={m1} alt="" />

</div>

<img
  src={menu4}
  alt="メニュー4"
  style={{ width: '180px', height: 'auto', maxWidth: '255px' }}
  onClick={() => {
    setScreen('rental-shop')
    window.scrollTo(0, 0)
  }}
/>

  </div>
)}

{screen === 'piece-guide' && (
  <div className="piece-guide">
    {guidePieces.map((piece) => (
      <div className="guide-piece" key={piece.name}>
        <h2>{piece.name}</h2>

        <div className="guide-board">
          {Array.from({ length: 25 }).map((_, index) => (
            <div
              className={`guide-cell ${
                piece.name !== 'ウォーゲーム' &&
  getGuideMoves(piece.name).some(
    (move) =>
      move[0] === Math.floor(index / 5) - 2 &&
      move[1] === index % 5 - 2
  )
    ? 'guide-move'
    : ''
              }`}
              key={index}
            >
              {index === 12 && (
                <img
                  src={piece.image}
                  alt={piece.name}
                />
              )}
            </div>
          ))}
        </div>

        <p>{getGuideDescription(piece.name)}</p>
      </div>
    ))}

    <button onClick={() => {
  jurassicAudioRef.current?.pause()
  if (jurassicAudioRef.current) {
    jurassicAudioRef.current.currentTime = 0
  }
  setScreen('opening')
}}>
  戻る
</button>
  </div>
)}


{screen === 'rental-shop' && (
  
  <div
    style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      overflow: 'hidden',
      background: '#000',
    }}
  >

        <audio src={welcomeMusic} autoPlay loop preload="auto" />


<div
  style={{
    position: 'absolute',
    left: `${Math.min(0, Math.max(window.innerWidth - 1670 * 0.6, 160 - playerPosition.x * 0.6))}px`,
    top: `${Math.min(0, Math.max(window.innerHeight - 941 * 0.6, 200 - playerPosition.y * 0.6))}px`,
    transform: 'scale(0.6)',
    transformOrigin: 'top left',
  }}
>


    <img
      src={gameScreen}
      alt="店内マップ"hayakuy
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        maxWidth: 'none',
        maxHeight: 'none',
      }}
    />

          <div
      style={{
        position: 'absolute',
        left: `${playerPosition.x}px`,
        top: `${playerPosition.y}px`,
        width: '96px',
        height: '128px',
        overflow: 'hidden',
        zIndex: 4,
      }}
    >
      <img
        src={gameCharacter}
        alt="主人公"
        style={{
          position: 'absolute',
          left: `${-playerFrame * 128 - 194}px`,
          top:
  playerDirection === 'down'
    ? '0px'
    : playerDirection === 'up'
    ? '-128px'
    : playerDirection === 'left'
    ? '-256px'
    : '-384px',
          width: '768px',
          height: '512px',
          maxWidth: 'none',
          imageRendering: 'pixelated',
        }}
      />
    </div>

<div
  style={{
    position: 'absolute',
    left: '920px',
    top: '168px',
    width: '90px',
height: '120px',
    zIndex: 3,
  }}
>
  <img
    src={hamukappa}
    alt="ハムカッパ"
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      imageRendering: 'pixelated',
    }}
  />
</div>

<div
  style={{
    position: 'absolute',
    left: '1320px',
    top: '145px',
    width: '100px',
    height: '160px',
    zIndex: 2
  }}
>
  <img
    src={megaphoneGirl}
    alt="メガホンのキャラクター"
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      imageRendering: 'pixelated',
    }}
  />
</div>

    </div>
{showNpcDialogue && (
  <div
    style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      transform: 'none',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '6px',
      padding: '8px 14px',
      minWidth: '300px',
      maxWidth: '90vw',
      fontSize: '16px',
      fontWeight: 'bold',
    }}
  >
    <img
      src={npcFaceIcon}
      alt="店員"
      style={{
        width: '64px',
        height: '64px',
        objectFit: 'contain',
        imageRendering: 'pixelated',
      }}
    />

    <div>
      ブツブツ… 隠しコマンド… 
      <br />
      開発者用… ↑↓BBB
    </div>
  </div>
)}

{showHamukappaDialogue && (
  <div
    style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      transform: 'none',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '6px',
      padding: '5px 9px',
      minWidth: '240px',
      maxWidth: '90vw',
      fontSize: '13px',
      fontWeight: 'bold',
    }}
  >
    <div
  style={{
    width: '64px',
    height: '64px',
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0,
    lineHeight: '1',
  }}
>
  <img
    src={hamukappa}
    alt="ハムカッパ"
    style={{
      position: 'absolute',
      width: '100px',
      height: '130px',
      left: '-18px',
      top: '0',
      maxWidth: 'none',
      imageRendering: 'pixelated',
    }}
  />
</div>
    <div>
      半径は違う…
      <br />
      中心は同じ…
      <br />
      1, 1, 2, 3, □, 8, 13
       <br />
       見えないものを見ようとしないで
       <br />
       見えてるものをどうにかして
      
      </div>
  </div>
)}

{showMegaphoneDialogue && (
  <div
    style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      transform: 'none',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '6px',
      padding: '5px 9px',
      minWidth: '240px',
      maxWidth: '90vw',
      fontSize: '13px',
      fontWeight: 'bold',
    }}
  >
    <div
      style={{
        width: '64px',
        height: '64px',
        flexShrink: 0,
      }}
    >
      <img
        src={megaphoneGirlFace}
        alt="メガホンのキャラクター"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
<div className="math-question">

  <h3>藤井風に勝ちたい…</h3>
 

</div>

  </div>
)}

{(showClerkDialogue || showRentalConfirm || showSetokanConfirm || rentalCompleted) && (
    <div
      style={{
        position: 'absolute',
        top: '0px',
        right: '20px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
      }}
    >
      <div
        style={{
          width: '260px',
          minHeight: '80px',
          padding: '12px',
          background: 'black',
          border: '2px solid white',
          borderRadius: '8px',
          color: 'white',
        }}
      >
        {showSetokanConfirm ? (
<>
  <div>最強ヒロイン 瀬戸環奈 ベストコレクションをレンタルしますか？</div>

  <div style={{
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '16px',
  }}>
    <button
      onClick={() => {
        new Audio(rentalCompleteSound).play()
        setRentedMovies(prev => [...prev, 'セトカン'])
        setShowSetokanConfirm(false)
        setRentalCompleted(true)
      }}
      style={{
        width: '68px',
        padding: '9px 0',
        background: '#245b35',
        color: 'white',
        border: '2px solid #142f1d',
        borderRadius: '4px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '2px 2px 0 #142f1d',
      }}
    >
      はい
    </button>

    <button
      onClick={() => {
        setShowSetokanConfirm(false)
      }}
      style={{
        width: '68px',
        padding: '9px 0',
        background: '#555',
        color: 'white',
        border: '2px solid #222',
        borderRadius: '4px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '2px 2px 0 #222',
      }}
    >
      いいえ
    </button>
  </div>
</>
) : showRentalConfirm ? (
  <>
    <div>{`${rentalCart.join('、')}をレンタルしますか？`}</div>

    <div
  style={{
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '16px',
  }}
>
  <button
  onClick={() => {
    new Audio(rentalCompleteSound).play()
    setRentedMovies(rentalCart)
    setRentalCart([])
    setShowRentalConfirm(false)
    setRentalCompleted(true)
  }}
    style={{
      width: '68px',
      padding: '9px 0',
      background: '#245b35',
      color: 'white',
      border: '2px solid #142f1d',
      borderRadius: '4px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      boxShadow: '2px 2px 0 #142f1d',
    }}
  >
    はい
  </button>

  <button
    onClick={() => {
      setShowRentalConfirm(false)
    }}
    style={{
      width: '68px',
      padding: '9px 0',
      background: '#555',
      color: 'white',
      border: '2px solid #222',
      borderRadius: '4px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      boxShadow: '2px 2px 0 #222',
    }}
  >
    いいえ
  </button>
</div>
  </>
) : (
  rentalCompleted
    ? 'あざまる～っ！'
 : (
  <span key={`clerk-${clerkLineIndex}`}>
    {[
      'シャイ！シャイ！シャイ！シャイ！シャイ！いらっしゃい！！！',
      'GET OUT!!!!',
      '決してひとりでは見ないでください。',
      '「もう”明日”なの？」「昨日から見ればね」',
      '勝つための唯一の方法は、プレイしないことだ',
      'エイドリアーン！！！！',
      'オッペンハイマーああああ！！',
    ][clerkLineIndex]}
  </span>
)
)}
      </div>

      <img
        src={character}
        alt="店員"
        style={{
          width: '100px',
          height: '100px',
          objectFit: 'cover',
          border: '3px solid black',
          imageRendering: 'pixelated',
        }}
      />
    </div>
    
        )}

    <div className="shop-controls">
  <div className="shop-dpad">
    


<button
  className="dpad-up"
  style={{ touchAction: 'none', userSelect: 'none', WebkitTouchCallout: 'none' }}
  onPointerDown={(e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    startMoving('up')
  }}
  onPointerUp={stopMoving}
  onPointerCancel={stopMoving}
  onContextMenu={(e) => e.preventDefault()}
>
  ▲
</button>

<button
  className="dpad-left"
  style={{ touchAction: 'none', userSelect: 'none', WebkitTouchCallout: 'none' }}
  onPointerDown={(e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    startMoving('left')
  }}
  onPointerUp={stopMoving}
  onPointerCancel={stopMoving}
  onContextMenu={(e) => e.preventDefault()}
>
  ◀
</button>

<button
  className="dpad-right"
  style={{ touchAction: 'none', userSelect: 'none', WebkitTouchCallout: 'none' }}
  onPointerDown={(e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    startMoving('right')
  }}
  onPointerUp={stopMoving}
  onPointerCancel={stopMoving}
  onContextMenu={(e) => e.preventDefault()}
>
  ▶
</button>

<button
  className="dpad-down"
  style={{ touchAction: 'none', userSelect: 'none', WebkitTouchCallout: 'none' }}
  onPointerDown={(e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    startMoving('down')
  }}
  onPointerUp={stopMoving}
  onPointerCancel={stopMoving}
  onContextMenu={(e) => e.preventDefault()}
>
  ▼
</button>

  </div>
</div>

<div className="shop-action-buttons">
  <button
  className="shop-button button-a"
  onClick={() => {
  const x = playerPosition.x
  const y = playerPosition.y

  if (showNpcDialogue) {
  setShowNpcDialogue(false)
  return
}

if (showHamukappaDialogue) {
  setShowHamukappaDialogue(false)
  return
}

if (showMegaphoneDialogue) {
  setShowMegaphoneDialogue(false)
  return
}

if (x >= 360 && x <= 392 && y === 200) {
  setShowNpcDialogue(true)
  return
}

if (showClerkDialogue || showRentalConfirm || showSetokanConfirm) {
  if (showClerkDialogue) {
    setClerkLineIndex(prev => (prev + 1) % 7)
  }
  setClerkBCount(0)
  setShowClerkDialogue(false)
  setShowRentalConfirm(false)
  setShowSetokanConfirm(false)
  return
}

if (x >= 680 && x <= 750 && y >= 140 && y <= 200) {
  setTimeout(() => {
    setShowClerkDialogue(true)
  }, 50)
  return
}

if (x === 904 && y === 168) {
  setShowHamukappaDialogue(true)
  return
}

if (
  x >= 1200 && x <= 1350 &&
  y >= 120 && y <= 240
) {
  setShowMegaphoneDialogue(true)
  return
}

if (
  y >= 140 && y <= 190 &&
  (
    (x >= 168 && x <= 232) ||
    (x >= 1256 && x <= 1352)
  )
) {
  setScreen('opening')
  return

  if (
  x >= 1200 && x <= 1350 &&
  y >= 120 && y <= 240
) {
  setShowMegaphoneDialogue(true)
  return
}

  

}

  if (x >= 0 && x <= 80 && y >= 190 && y <= 280) {
  setShowMovieNotes(true)
}

if (x >= 420 && x <= 490 && y >= 170 && y <= 230) {
  setShowWhiteWhale(true)
}

if (x >= 104 && x <= 424 && y >= 488 && y <= 510) {
  setShowMidsummer(true)
}

if (x >= 8 && x <= 40 && y >= 616 && y <= 680) {
  setShowSquidGame(true)
}

if (x >= 616 && x <= 904 && y >= 488 && y <= 488) {
  setShowFunnyGame(true)
}



if (x >= 296 && x <= 328 && y >= 200 && y <= 200) {
  setShowDNote(true)
}

if (x >= 1096 && x <= 1128 && y >= 200 && y <= 200) {
  setShowUsogui(true)
}

if (x >= 104 && x <= 392 && y === 744) {
  setShowInterestArea(true)
}

if (x >= 616 && x <= 936 && y === 744) {
  setShowEsther(true)
}

if (x >= 952 && x <= 1048 && y >= 152 && y <= 248) {
  setShowBugonia(true)
}

if (x >= 1160 && x <= 1448 && y === 744) {
  setShowBackrooms(true)
}

}}
>
  A
</button>
  <button
className="shop-button button-b"
onClick={() => {
  if (showClerkDialogue) {
    const next = clerkBCount + 1
    setClerkBCount(next)

    if (next === 10) {
      setShowClerkDialogue(false)
      setTimeout(() => setShowSetokanConfirm(true), 50)
    }
    return
  }

  setShopCommand(prev => {
    const next = [...prev, 'B'].slice(-5)

    if (next.join(',') === 'up,down,B,B,B') {
      setShowRentalList(true)
      return []
    }

    return next
  })
}}
>
  B
</button>
</div>

{showRentalList && (
  <div style={{
  position: 'absolute',
  inset: '10%',
  zIndex: 100,
  background: 'black',
  color: 'white',
  border: '3px solid white',
  padding: '20px',
  overflowY: 'auto',
}}>
    <h2 style={{
  textAlign: 'center',
  color: '#f5d58a',
  fontSize: '26px',
  letterSpacing: '3px',
  borderBottom: '2px solid #a77b3b',
  paddingBottom: '12px',
  marginBottom: '20px',
}}>
  VIDEO RENTAL
</h2>

<button
  onClick={() => {
    setRentalCart([
      '白鯨',
      'ミッドサマー',
      'ファニーゲーム',
      'イカゲーム',
      'デスノート',
      '嘘喰い',
      '関心領域',
      'エスター',
      'ブゴニア',
      'バックルームズ',
    ])
  }}
  style={{
    display: 'block',
    margin: '0 auto 15px',
    padding: '10px 30px',
    background: '#a77b3b',
    color: 'white',
    border: '2px solid #f5d58a',
    fontSize: '18px',
    letterSpacing: '2px',
    cursor: 'pointer',
  }}
>
  ALL SELECT
</button>

   {['白鯨', 'ミッドサマー', 'ファニーゲーム', 'イカゲーム', 'デスノート', '嘘喰い', '関心領域', 'エスター', 'ブゴニア', 'バックルームズ'].map(movie => (
<div
  key={movie}
  onClick={() => {
    setRentalCart(prev =>
      prev.includes(movie)
        ? prev.filter(item => item !== movie)
        : [...prev, movie]
    )
  }}
  style={{
    color: rentalCart.includes(movie) ? '#f5d58a' : 'white',
    fontSize: '19px',
    padding: '9px 12px',
    cursor: 'pointer',
    textAlign: 'center',
  }}
>
  {movie}
</div>
))}
    <div
  onClick={() => setShowRentalList(false)}
  style={{
    color: '#aaa',
    fontSize: '14px',
    textAlign: 'center',
    marginTop: '24px',
    cursor: 'pointer',
  }}
>
  × CLOSE
</div>

<div
  onClick={() => {
    if (rentalCart.length === 0) return
    setShowRentalList(false)
    setShowRentalConfirm(true)
  }}
  style={{
    color: rentalCart.length > 0 ? '#f5d58a' : '#666',
    fontSize: '17px',
    textAlign: 'center',
    marginTop: '22px',
    cursor: 'pointer',
  }}
>
  RENT
</div>

  </div>
)}

{showMovieNotes && (
  <>
  <div style={{ position: 'absolute', inset: 0, zIndex: 11, pointerEvents: 'none' }}>
    <button
      onClick={() => {
        setShowMovieNotes(false)
        setShowBestMovies(false)
      }}
      style={{
        position: 'absolute',
        top: '5%',
        right: '5%',
        pointerEvents: 'auto',
        background: 'black',
        color: 'white',
        border: '1px solid white',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
height: '32px',
minWidth: '32px',
minHeight: '32px',
padding: 0,
boxSizing: 'border-box',
aspectRatio: '1 / 1',
        fontSize: '20px',
        cursor: 'pointer',
        
      }}
    >
      ×
    </button>
  </div>
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 10,
      background: 'black',
color: 'white',
border: '2px solid white',
borderRadius: '8px',
      padding: '16px',
      overflowY: 'auto',
      whiteSpace: 'pre-wrap',
    }}
  >
    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
  <button
    onClick={() => {
      setShowBestMovies(false)
      setShowMovieNotes(true)
    }}
    style={{
      flex: 1,
      padding: '8px',
      background: showBestMovies ? 'black' : '#333',
      color: 'white',
      border: '1px solid white',
      borderRadius: '6px',
    }}
  >
    映画ノート
  </button>

  <button
    onClick={() => setShowBestMovies(true)}
    style={{
      flex: 1,
      padding: '8px',
      background: showBestMovies ? '#333' : 'black',
      color: 'white',
      border: '1px solid white',
      borderRadius: '6px',
    }}
  >
    BEST
  </button>
</div>

{!showBestMovies && (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '8px', marginBottom: '16px' }}>
    {[2022, 2023, 2024, 2025, 2026].map((year) => (
      <button
        key={year}
        onClick={() => setSelectedMovieYear(year)}
        style={{
          padding: '8px',
          whiteSpace: 'nowrap',
          background: 'black',
          color: 'white',
          border: selectedMovieYear === year ? '2px solid white' : '1px solid #777',
          borderRadius: '6px',
        }}
      >
        {year}年
      </button>
    ))}
  </div>
)}

{!showBestMovies && (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
  {movieNotesByYear[selectedMovieYear].split('\n').filter(line => line.trim()).map((line, index) => {
    const match = line.trim().match(/^(.*?)\s+(\d+点|👼(?:×\d+)?)(?:\s+\[(.*?)\]\s+(\d{4})年)?$/)

    if (!match) return <div key={index}>{line}</div>


    return (
      <div
        key={index}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          borderBottom: '1px solid #555',
          padding: '6px 0',
        }}
      >
<div style={{ flex: 1, minWidth: 0 }}>
  <div style={{ overflowWrap: 'anywhere' }}>{match[1]}</div>
  {selectedMovieYear === 2026 && match[3] && (
    <div style={{ fontSize: '12px', color: '#aaa', marginTop: '3px' }}>
      {match[3]} ・ {match[4]}年
    </div>
  )}
</div>
<span style={{ whiteSpace: 'nowrap', fontWeight: 'bold' }}>{match[2]}</span>
      </div>
    )
  })}
</div>)}

{showBestMovies && (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    
{bestMovieDetails.map((movie, index) => (
  <div
    key={index}
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      borderBottom: '1px solid #555',
      padding: '8px 0',
      color: 'white',
    }}
  >
    {movie.posterPath ? (
      <img
        src={`https://image.tmdb.org/t/p/w185${movie.posterPath}`}
        alt={`${movie.name}のポスター`}
        style={{
          width: '90px',
          flexShrink: 0,
          objectFit: 'contain',
        }}
      />
    ) : (
      <div
        style={{
          width: '90px',
          height: '135px',
          flexShrink: 0,
          background: '#333',
        }}
      />
    )}

    <div style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
      <div>{movie.name}</div>
      {movie.releaseDate && (
        <div style={{ fontSize: '12px', color: '#aaa', marginTop: '6px' }}>
          {movie.releaseDate.slice(0, 4)}年
        </div>
      )}
    </div>
  </div>
))}

  </div>
)}
  
   
  </div>
  </>
)}
  </div>
)}

{showWhiteWhale && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >

     <h2
  style={{
    textAlign: 'center',
    fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
    color: 'white',
    fontSize: '30px',
    fontWeight: 'bold',
    letterSpacing: '8px',
    margin: '0 0 16px',
    paddingBottom: '10px',
    borderBottom: '1px solid #555',
  }}
>
  白鯨
</h2>

<div
  style={{
    textAlign: 'center',
    color: 'white',
    fontSize: '26px',
    fontWeight: 'bold',
    marginTop: '20px',
    marginBottom: '20px',
    width: '100%',
    alignSelf: 'center',
  }}
>
  能力：鯨隠
</div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={whiteWhaleVHS}
        alt="白鯨 VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        
       
        <p>
          前方と左右斜め前に進める。
          潜水して駒と重なることができる。
        </p>
      </div>


    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
  setRentalCart(prev =>
    prev.includes('白鯨') ? prev : [...prev, '白鯨']
  )
  setShowWhiteWhale(false)
}}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => setShowWhiteWhale(false)}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}

{showMidsummer && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      ミッドサマー
    </h2>


  <div
  style={{
    textAlign: 'center',
    color: 'white',
    fontSize: '26px',
marginTop: '20px',
    fontWeight: 'bold',
    marginBottom: '20px',
    width: '100%',
alignSelf: 'center',
  }}
>
  能力：祝祭
</div>


<div
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    flex: 1,
    minHeight: 0,
  }}
>
  <img
    src={midsummerVHS}
    alt="ミッドサマー VHS"
    style={{
      width: '110px',
      maxHeight: '180px',
      objectFit: 'contain',
      flexShrink: 0,
    }}
  />



<div
  style={{
    flex: 1,
    minWidth: 0,
    textAlign: 'left',
    overflowY: 'auto',
  }}
>
  <p>
    他の駒を生贄に捧げ、その駒の移動範囲を取得する。能力の継承はできない。
  </p>
</div>
</div>



    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
  setRentalCart(prev =>
    prev.includes('ミッドサマー') ? prev : [...prev, 'ミッドサマー']
  )
  setShowMidsummer(false)
}}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => setShowMidsummer(false)}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>

  </div>
)}


{showSquidGame && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      イカゲーム
    </h2>

    <div
      style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '22px',
        marginTop: '10px',
        fontWeight: 'bold',
        marginBottom: '16px',
        width: '100%',
      }}
    >
      能力：오징어 게임
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={squidGameVhs}
        alt="イカゲーム VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        <p>세 가지 게임을 해보자</p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
          setRentalCart(prev =>
            prev.includes('イカゲーム') ? prev : [...prev, 'イカゲーム']
          )
          setShowSquidGame(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => setShowSquidGame(false)}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}


{showFunnyGame && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >

     <h2
  style={{
    textAlign: 'center',
    fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
    color: 'white',
    fontSize: '30px',
    fontWeight: 'bold',
    letterSpacing: '8px',
    margin: '0 0 16px',
    paddingBottom: '10px',
    borderBottom: '1px solid #555',
  }}
>
  ファニーゲーム
</h2>

<div
  style={{
    textAlign: 'center',
    color: 'white',
    fontSize: '20px',
    fontWeight: 'bold',
    marginTop: '20px',
    marginBottom: '20px',
    width: '100%',
    alignSelf: 'center',
  }}
>
  能力：トリックスター
</div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={funnygameVHS}
        alt="ファニーゲーム VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        
       
        <p>
          盤上に配置されると自動的に行動を開始する。
          敵味方の区別なく、移動範囲内にいる駒を捕獲
          しながら盤上を動き回る。
        </p>
      </div>


    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
  setRentalCart(prev =>
    prev.includes('ファニーゲーム') ? prev : [...prev, 'ファニーゲーム']
  )
  setShowFunnyGame(false)
}}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => {
  setShowFunnyGame(false)
  setShowFunnyGame(false)
}}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}

{showInterestArea && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      関心領域
    </h2>

    <div
      style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '20px',
        fontWeight: 'bold',
        marginTop: '20px',
        marginBottom: '20px',
      }}
    >
      能力：関心領域
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={interestAreaVHS}
        alt="関心領域 VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        <p>
          盤上に配置すると、その駒を中心に十字状の領域を展開する。
          領域内にいる駒は敵味方を問わず、相手に捕獲されなくなる。
          この駒自身は移動できない。
        </p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
          setRentalCart(prev =>
            prev.includes('関心領域') ? prev : [...prev, '関心領域']
          )
          setShowInterestArea(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => setShowInterestArea(false)}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}

{showEsther && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      エスター
    </h2>

    <div
      style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '20px',
        fontWeight: 'bold',
        marginTop: '20px',
        marginBottom: '20px',
      }}
    >
      能力：成長
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={estherVhs}
        alt="エスター VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        <p>
          初期移動範囲はゼロマス。
          1ターン経過するごとに、ランダムな移動先が1マス増える。
          成長した移動先は維持され、最終的には盤上のすべてのマスへ移動できる。
        </p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
          setRentalCart(prev =>
            prev.includes('エスター') ? prev : [...prev, 'エスター']
          )
          setShowEsther(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => setShowEsther(false)}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}

{showBugonia && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      ブゴニア
    </h2>

    <div
      style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '20px',
        fontWeight: 'bold',
        marginTop: '20px',
        marginBottom: '20px',
      }}
    >
      能力：侵略
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={bugoniaVhs}
        alt="ブゴニア VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        <p>
          盤面に配置した瞬間、盤上にある駒の半数をランダムにタイタニックへ変化させる。
          対象数は奇数の場合、切り上げる。
        </p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
          setRentalCart(prev =>
            prev.includes('ブゴニア') ? prev : [...prev, 'ブゴニア']
          )
          setShowBugonia(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => setShowBugonia(false)}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}

{showUsogui && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      嘘喰い
    </h2>

    <div
      style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '20px',
        fontWeight: 'bold',
        marginTop: '20px',
        marginBottom: '20px',
        width: '100%',
        alignSelf: 'center',
      }}
    >
      能力：あちらべこちらべ
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={usoguiVHS}
        alt="嘘喰い VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        <p>
          発動すると勝利条件が逆転し、両陣営のタイタニックに消失能力が付与される
        </p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
          setRentalCart(prev =>
            prev.includes('嘘喰い') ? prev : [...prev, '嘘喰い']
          )
          setShowUsogui(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => {
          setShowUsogui(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}

{showBackrooms && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      バックルームズ
    </h2>

    <div
      style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '26px',
        fontWeight: 'bold',
        marginTop: '20px',
        marginBottom: '20px',
      }}
    >
      能力：ルーム
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={backroomsVhs}
        alt="バックルームズ VHS"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        <p>
          ルームを設置する。
          ルームに入った駒は、盤面上の空いているマスへ
          瞬間移動する。
          
        </p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
          setRentalCart(prev =>
            prev.includes('バックルームズ')
              ? prev
              : [...prev, 'バックルームズ']
          )
          setShowBackrooms(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => setShowBackrooms(false)}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}


{showDNote && (
  <div
    style={{
      position: 'absolute',
      inset: '10%',
      zIndex: 20,
      background: 'black',
      color: 'white',
      border: '2px solid white',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
        color: 'white',
        fontSize: '30px',
        fontWeight: 'bold',
        letterSpacing: '8px',
        margin: '0 0 16px',
        paddingBottom: '10px',
        borderBottom: '1px solid #555',
      }}
    >
      デスノート
    </h2>

    <div
      style={{
        textAlign: 'center',
        color: 'white',
        fontSize: '20px',
        fontWeight: 'bold',
        marginTop: '20px',
        marginBottom: '20px',
        width: '100%',
        alignSelf: 'center',
      }}
    >
      能力：デスノート
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flex: 1,
        minHeight: 0,
      }}
    >
      <img
        src={dNote}
        alt="デスノート"
        style={{
          width: '110px',
          maxHeight: '180px',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          overflowY: 'auto',
        }}
      >
        <p>
          デスノートに駒の名前を一文字ずつ記入する。
          名前をすべて書き終えると、その駒は盤上から消滅する。
        </p>
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        paddingTop: '12px',
      }}
    >
      <button
        onClick={() => {
          new Audio(rentalSound).play()
          setRentalCart(prev =>
            prev.includes('デスノート')
              ? prev
              : [...prev, 'デスノート']
          )
          setShowDNote(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#173d24',
          color: 'white',
          border: '1px solid #7cff9b',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルする
      </button>

      <button
        onClick={() => {
          setShowDNote(false)
        }}
        style={{
          padding: '10px 24px',
          background: '#222',
          color: 'white',
          border: '1px solid #aaa',
          fontSize: '15px',
          cursor: 'pointer',
        }}
      >
        レンタルしない
      </button>
    </div>
  </div>
)}

{onlineScreen && (
  <div className={`online-screen turn-select ${showStageSelect ? 'stage-selection-active' : ''}`}>
    <video
  ref={squidDarumaVideoRef}
  src={squidDarumaVideo}
  preload="auto"
  playsInline
  style={{ display: 'none' }}
/>
<div style={{
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}}>
  <button onClick={() => {
const audio = squidDarumaAudioRef.current
audio.muted = true
audio.play().then(() => {
  audio.pause()
  audio.currentTime = 0
  audio.muted = false
}).catch(() => {})
    const deloreanAudio = deloreanAudioRef.current
deloreanAudio.play().then(() => {
  deloreanAudio.pause()
  deloreanAudio.currentTime = 0
}).catch(() => {})
    createRoom()
  }}>CREATE CINEMA ROOM</button>

  <button
    onClick={() => {
  const nextCount = stageTapCount + 1
  setStageTapCount(nextCount)

  if (nextCount >= 5) {
    setShowStageSelect(true)
    setStageTapCount(0)
  }
}}
style={{
  position: 'absolute',
  left: 'calc(100% + 8px)',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '42px',
  height: '42px',
  padding: 0,
  border: 'none',
  borderRadius: '50%',
  background: 'transparent',
  color: 'rgba(255, 255, 255, 0.08)',
  fontSize: '25px',
  cursor: 'pointer',
}}
  >
    ◎
  </button>
</div>
    <input
      type="number"
      placeholder="ROOM ID"
      value={roomId ?? ''}
      onChange={(e) => setRoomId(e.target.value)}
    />
   <button onClick={() => {
  const video = squidDarumaVideoRef.current
  if (video) {
    video.muted = true
    video.play().then(() => {
      video.pause()
      video.currentTime = 0
    }).catch(() => {})
  }
const audio = squidDarumaAudioRef.current
audio.muted = true
audio.play().then(() => {
  audio.pause()
  audio.currentTime = 0
  audio.muted = false
}).catch(() => {})
const deloreanAudio = deloreanAudioRef.current
deloreanAudio.play().then(() => {
  deloreanAudio.pause()
  deloreanAudio.currentTime = 0
}).catch(() => {})
  joinRoom()
}}>JOIN CINEMA ROOM</button>
{showStageSelect && (
  <div className="stage-select">
    <h2>SELECT STAGE</h2>

    {[
      'ユニバステージ',
      'ジュラシック・パーク',
      'バック・トゥ・ザ・フューチャー',
      'スター・ウォーズ',
      'スパイダーマン',
      'ジョーズ'
    ].map(stage => (
      <button
        key={stage}
        onClick={() => setSelectedStage(stage)}
        style={{
          border: selectedStage === stage
            ? '2px solid gold'
            : '1px solid white',
          opacity: selectedStage === stage ? 1 : 0.7
        }}
      >
        {stage}
      </button>
    ))}

    <button onClick={() => setShowStageSelect(false)}>
      CLOSE
    </button>
  </div>
)}
  </div>
)}

{screen === 'cpu-level' && (
  <div className="cpu-level">
    <div onClick={() => {
      setCpuLevel('EASY')
      setScreen('turn-select')
    }}>EASY</div>

    <div onClick={() => {
  setCpuLevel('NORMAL')
  setScreen('turn-select')
}}>NORMAL</div>
    <div onClick={() => {
  setCpuLevel('HARD')
  setScreen('turn-select')
}}>HARD</div>
  </div>
)}

{screen === 'turn-select' && (
  <div className="turn-select cpu-turn-select">
    <div className="turn-choice" onClick={() => {
      setPieces(initialPiecesRef.current)
setPlayerHand([
  ...(rentedMovies.includes('白鯨')
    ? [{ name: '白鯨', image: whiteWhale }]
    : []),
  ...(rentedMovies.includes('ファニーゲーム')
    ? [{ name: 'ファニーゲーム', image: funnyGame }]
    : []),
    ...(rentedMovies.includes('ミッドサマー')
  ? [{ name: 'ミッドサマー', image: midsummerPiece }]
  : []),
    ...(rentedMovies.includes('デスノート')
    ? [{ name: 'デスノート', image: deathNotePiece }]
    : []),
    ...(rentedMovies.includes('嘘喰い')
  ? [{ name: '嘘喰い', image: usoguiPiece }]
  : []),
  ...(rentedMovies.includes('イカゲーム')
    ? [{ name: 'イカゲーム', image: squidGamePiece }]
    : []),
  ...(rentedMovies.includes('関心領域')
    ? [{ name: '関心領域', image: interestArea }]
    : []),
      ...(rentedMovies.includes('エスター')
    ? [{ name: 'エスター', image: esther }]
    : []),
  ...(rentedMovies.includes('ブゴニア')
    ? [{ name: 'ブゴニア', image: bugonia }]
    : []),
  ...(rentedMovies.includes('バックルームズ')
  ? [{ name: 'バックルームズ', image: backrooms }]
  : [])  
])

setOpponentHand([])
setRoomId(null)
setPlayerSide('player')
  setTrapCube(Math.floor(Math.random() * 9))
  setOpponentTrapCube(Math.floor(Math.random() * 9))
  setTurn('player')
  setRoomId(null)
  setScreen('game')
    if (selectedStage === 'バック・トゥ・ザ・フューチャー') {
    playBackToTheFutureMusic()
  }
}}>
   FIRST PLAYER
</div>
  
    <div className="turn-choice" onClick={() => {
      setPieces(initialPiecesRef.current)
setPlayerHand([
  ...(rentedMovies.includes('白鯨')
    ? [{ name: '白鯨', image: whiteWhale }]
    : []),
  ...(rentedMovies.includes('ファニーゲーム')
    ? [{ name: 'ファニーゲーム', image: funnyGame }]
    : []),
    ...(rentedMovies.includes('ミッドサマー')
  ? [{ name: 'ミッドサマー', image: midsummerPiece }]
  : []),
  ...(rentedMovies.includes('デスノート')
    ? [{ name: 'デスノート', image: deathNotePiece }]
    : []),
    ...(rentedMovies.includes('嘘喰い')
  ? [{ name: '嘘喰い', image: usoguiPiece }]
  : []),
    ...(rentedMovies.includes('イカゲーム')
    ? [{ name: 'イカゲーム', image: squidGamePiece }]
    : []),
      ...(rentedMovies.includes('関心領域')
    ? [{ name: '関心領域', image: interestArea }]
    : [])
])
setOpponentHand([])
setPlayerSide('player')
  setTrapCube(Math.floor(Math.random() * 9))
  setOpponentTrapCube(Math.floor(Math.random() * 9))
  setTurn('opponent')
  setScreen('game')
}}>
    SECOND PLAYER
</div>
  </div>
)}

    {screen === 'game' && !onlineScreen && (
      <div className="game">

{showSquidDarumaVideo && (
  <div style={{
    position: 'fixed',
    inset: 0,
    zIndex: 10000,
    background: 'black',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}>
    <video
  key={squidDarumaSignal}
  ref={squidDarumaVideoRef}
  src={squidDarumaVideo}
            autoPlay
  onLoadedData={(e) => {
  e.currentTarget.muted = true
  e.currentTarget.play().catch(() => {})

  const audio = squidDarumaAudioRef.current
  audio.currentTime = 0
  audio.play().catch(() => {})
}}
      
      playsInline
      
  onEnded={() => {
  setShowSquidDarumaVideo(false)

  if (!roomId) {
    setSquidDoubleMoves(2)
  }
}}
      style={{
        width: '100%',
        maxHeight: '100%',
        objectFit: 'contain',
      }}
    />
  </div>
)}

        {roomId && <div>ルームID: {roomId}</div>}

        <div>M: 0</div>

<button className="home-button" onClick={async () => {
  if (jurassicAudioRef.current) {
  jurassicAudioRef.current.pause()
  jurassicAudioRef.current.currentTime = 0
}
  if (roomId) {
    const { data } = await supabase
      .from('game')
      .select('game_state')
      .eq('room_id', roomId)
      .single()

    if (data) {
      await supabase
        .from('game')
        .update({
          game_state: {
            ...data.game_state,
            gameEnded: true,
          },
        })
        .eq('room_id', roomId)
    }
  }

  setPieces(initialPiecesRef.current)
  setResult(null)
  setRoomId(null)
  setScreen('opening')
}}>戻る</button>

      <div className="hand-box opponent-hand-box">
  {opponentHand.map((piece, index) => (
    <img
      key={index}
      className="hand-piece opponent-hand-piece"
      src={piece.image}
      alt={piece.name}
    />
  ))}
</div>

      <div className={`board ${playerSide === 'opponent' ? 'opponent-board' : ''} ${selectedStage === 'ジョーズ' ? 'jaws-stage' : ''} ${selectedStage === 'スパイダーマン' ? 'spiderman-stage' : ''}${selectedStage === 'ジュラシック・パーク' ? 'jurassic-stage' : ''}${selectedStage === 'バック・トゥ・ザ・フューチャー' ? 'bttf-stage' : ''}${selectedStage === 'スター・ウォーズ' ? 'starwars-stage' : ''}${selectedStage === 'ユニバステージ' ? 'universal-stage' : ''}`}>
        {selectedStage === 'ジョーズ' && <div className="jaws-background" />}






        {selectedStage === 'スパイダーマン' && <div className="spiderman-background" />}
        {selectedStage === 'ジュラシック・パーク' && <div className="jurassic-background" />}
        {selectedStage === 'バック・トゥ・ザ・フューチャー' && <div className="bttf-background" />}
        {selectedStage === 'スター・ウォーズ' && <div className="starwars-background" />}
{selectedStage === 'スター・ウォーズ' && (
  <img
    src={lightsaber}
    alt="ライトセーバー"
    style={{
      position: 'absolute',
      left: `${lightsaberPosition.col * (100 / 9)}%`,
      top: `${lightsaberPosition.row * (100 / 9)}%`,
      width: `${300 / 9}%`,
      height: `${200 / 9}%`,
      objectFit: 'fill',
      zIndex: 20,
      pointerEvents: 'none',
      transform: playerSide === 'opponent' ? 'rotate(180deg)' : 'none',
    }}
  />
)}


        {selectedStage === 'ユニバステージ' && <div className="universal-background" />}

{selectedStage === 'ジュラシック・パーク' && showTrex && trexPosition && (
  <img
    src={trex}
    alt="T-Rex"
    style={{
      position: 'absolute',
      left: `${trexPosition.col * (100 / 9)}%`,
      top: `${trexPosition.row * (100 / 9)}%`,
      width: `${300 / 9}%`,
      height: `${300 / 9}%`,
      objectFit: 'fill',
      zIndex: 20,
      transform: playerSide === 'opponent' ? 'rotate(180deg)' : 'none',
      pointerEvents: 'none'
      
    }}
    
  />
)}

        {Array.from({ length: 81 }, (_, index) => {
         
          const row = Math.floor(index / 9)
          const col = index % 9

          const squarePieces = pieces.filter(
  (piece) => piece.row === row && piece.col === col
)

const piece = squarePieces.find(
  (piece) => !(piece.name === '白鯨' && piece.whaleHidden)
) || squarePieces[0]

          const legalMoves = selectedPiece?.fromHand
  ? Array.from({ length: 81 }, (_, index) => ({
      row: Math.floor(index / 9),
      col: index % 9,
    })).filter(
      (move) =>
        !pieces.some(
          (p) => p.row === move.row && p.col === move.col
        )
    )
: getLegalMoves(selectedPiece, pieces).filter((move) => {
    const isInsideArea = (r, c, area) =>
(r === area.row && c === area.col) ||
(r === area.row - 1 && c === area.col) ||
(r === area.row + 1 && c === area.col) ||
(r === area.row && c === area.col - 1) ||
(r === area.row && c === area.col + 1)

    const areas = pieces.filter(
      (p) => p.name === '関心領域'
    )

    const destinationInside = areas.some((area) =>
      isInsideArea(move.row, move.col, area)
    )

    const currentInside = areas.some((area) =>
      isInsideArea(selectedPiece.row, selectedPiece.col, area)
    )

    if (
      selectedPiece.name === 'タイタニック' &&
      destinationInside
    ) return false

if (
  areas.some((area) =>
    (selectedPiece.side ?? 'player') !== (area.side ?? 'player') &&
    isInsideArea(move.row, move.col, area)
  )
) return false

    if (
      selectedPiece.interestAreaEntered &&
      !currentInside &&
      destinationInside
    ) return false

    return true
  })

const bridge = squidGlassBridge
const isGlassBridge = bridge !== null &&
  col >= bridge.leftCol &&
  col <= bridge.leftCol + 1

const glassSide = col - (bridge?.leftCol ?? 0)
const isBrokenGlass = isGlassBridge &&
  bridge.broken.some(
    cell => cell.row === row && cell.side === glassSide
  )

          return (

            

            <div
            
  className={`square ${
selectedStage === 'ジョーズ' &&
(
  (
    playerSide === 'player' &&
    jawsTrapCell.some(trap =>
      trap.row === row && trap.col === col
    )
  ) ||
  (
    playerSide === 'opponent' &&
    jawsOpponentTrapCell.some(trap =>
      trap.row === row && trap.col === col
    )
  )
)
    ? 'jaws-trap-marker'
: selectedStage === 'スパイダーマン' &&
  spiderWebTrappedPiece &&
  spiderWebTrappedPiece.row === row &&
  spiderWebTrappedPiece.col === col
    ? 'spider-web-trap-marker'
      : squidTugSelectMode &&
  piece &&
  (piece.side ?? 'player') !== (selectedPiece?.side ?? 'player')
    ? 'tug-target'
    :
  midsummerSacrificeMode &&
  piece &&
  piece.name !== 'ミッドサマー' &&
  piece.name !== 'タイタニック' &&
  (piece.side ?? 'player') === playerSide
    ? 'sacrifice-target'
    : squidBridgeSelectMode || legalMoves.some((move) =>
  move.row === row && move.col === col
)
      ? 'legal-move'
      : ''
}`}
  style={{
  position: 'relative',
  background: isGlassBridge
    ? isBrokenGlass
      ? '#050505'
      : 'linear-gradient(135deg, rgba(210,250,255,0.65), rgba(75,190,220,0.3), rgba(220,255,255,0.7))'
    : undefined,
    
  border: isGlassBridge
    ? isBrokenGlass
      ? '2px solid #111'
      : '2px solid rgba(190,245,255,0.9)'
    : undefined,
    borderRight: col === 8 ? 'none' : undefined,
  boxShadow: pieces.some((area) =>
  area.name === '関心領域' &&
  (
(row === area.row && col === area.col) ||
(row === area.row - 1 && col === area.col) ||
(row === area.row + 1 && col === area.col) ||
(row === area.row && col === area.col - 1) ||
(row === area.row && col === area.col + 1)
  )
)
  ? 'inset 0 0 12px rgba(255,255,255,0.9), 0 0 12px rgba(255,255,255,0.8)'
  : isGlassBridge && !isBrokenGlass
    ? 'inset 0 0 8px rgba(255,255,255,0.9), 0 0 8px rgba(100,220,255,0.6)'
    : undefined,
}}
  key={index}
  onClick={async () => {
  if (screen !== 'game') return

  if (squidBridgeSelectMode) {
  const leftCol = Math.min(col, 7)

  const safeSides = Array.from(
    { length: 9 },
    () => Math.random() < 0.5 ? 0 : 1
  )

  setSquidGlassBridge({
    leftCol,
    safeSides,
    broken: [],
  })

  setSquidBridgeSelectMode(false)
   setSquidBridgeUsed(true)
  setSelectedPiece(null)

  const nextDoubleMoves = Math.max(0, squidDoubleMoves - 1)
  setSquidDoubleMoves(nextDoubleMoves)

  const nextTurn = nextDoubleMoves > 0
    ? turn
    : turn === 'player' ? 'opponent' : 'player'

  updateGameState(
  pieces,
  nextTurn,
  playerHand,
  mistMoveCount,
  false,
  null,
  funnyGameNextTarget,
  squidDarumaSignal,
  {
    leftCol,
    safeSides,
    broken: [],
  }
)

  if (!roomId) {
    setTurn(nextTurn)
  }

  return
}

if (squidTugSelectMode) {
  if (
    !piece ||
    (piece.side ?? 'player') === (selectedPiece.side ?? 'player')
  ) return

  playSyogiSound()

  const direction = (selectedPiece.side ?? 'player') === 'player' ? 1 : -1
  let destinationRow = row

  while (
    destinationRow + direction >= 0 &&
    destinationRow + direction <= 8
  ) {
    const nextRow = destinationRow + direction

    if (pieces.some(
      (p) => p.row === nextRow && p.col === col
    )) break

    destinationRow = nextRow
  }

  const nextPieces = pieces.map((p) =>
    p.row === row &&
    p.col === col &&
    p.name === piece.name &&
    (p.side ?? 'player') === (piece.side ?? 'player')
      ? { ...p, row: destinationRow }
      : p
  )

  setPieces(nextPieces)
  setSquidTugUsed(true)
  setSquidTugSelectMode(false)
  setSelectedPiece(null)
  const nextTurn =
  (selectedPiece.side ?? 'player') === 'player'
    ? 'opponent'
    : 'player'

if (roomId) {
  updateGameState(
    nextPieces,
    nextTurn,
    playerHand,
    mistMoveCount,
    false,
    null,
    funnyGameNextTarget,
    squidDarumaSignal,
    squidGlassBridge
  )
} else {
  setTurn(nextTurn)
}
  return
}

    if (midsummerSacrificeMode) {
    if (
      !piece ||
      piece.name === 'ミッドサマー' ||
      piece.name === 'タイタニック' ||
      (piece.side ?? 'player') !== playerSide
    ) return

    playSyogiSound()

    if (piece.inheritedMoves) return

const inheritedProfile = { ...piece }

    const nextPieces = pieces
      .filter((p) => !(
        p.row === row &&
        p.col === col &&
        p.name === piece.name &&
        (p.side ?? 'player') === (piece.side ?? 'player')
      ))
      .map((p) =>
        p.name === 'ミッドサマー' &&
        p.row === selectedPiece.row &&
        p.col === selectedPiece.col
          ? { ...p, inheritedMoves: inheritedProfile }
          : p
      )

        if (roomId) {
      updateGameState(
        nextPieces,
playerSide === 'player' ? 'opponent' : 'player',
playerHand,
        mistMoveCount,
        false,
        null
      )
    } else {
      setPieces(nextPieces)
    }

    setSelectedPiece(null)
    setMidsummerSacrificeMode(false)
    return
  }
  
  if (selectedPiece?.fromHand) {
    if (turn !== playerSide) return
    if (piece) return

    if (
  pieces.some(
    p =>
      p.name === 'バックルームズ' &&
      p.warpZone?.row === row &&
      p.warpZone?.col === col
  )
) return

  if (
  selectedPiece.name === '関心領域' &&
  pieces.some((p) =>
    (p.side ?? 'player') !== playerSide &&
    (
      (p.row === row && p.col === col) ||
      (p.row === row - 1 && p.col === col) ||
      (p.row === row + 1 && p.col === col) ||
      (p.row === row && p.col === col - 1) ||
      (p.row === row && p.col === col + 1)
    )
  )
) return

    if (!playerHand.some(
  (handPiece, index) =>
    index === selectedPiece.handIndex &&
    handPiece.name === selectedPiece.name
)) return

if (selectedPiece.name === 'バックルームズ') {
  const direction = playerSide === 'opponent' ? 1 : -1
  const warpRow = row + direction * 2

  if (
    warpRow < 0 ||
    warpRow > 8 ||
    pieces.some(
      p => p.row === warpRow && p.col === col
    )
  ) return
}

    playSyogiSound()

    let nextPieces = [
  ...pieces.map((piece) =>
  selectedPiece.name === '関心領域' &&
  (
    (piece.row === row && piece.col === col) ||
    (piece.row === row - 1 && piece.col === col) ||
    (piece.row === row + 1 && piece.col === col) ||
    (piece.row === row && piece.col === col - 1) ||
    (piece.row === row && piece.col === col + 1)
  )
    ? { ...piece, interestAreaInitial: true, interestAreaEntered: true }
    : piece
),
  {
    ...selectedPiece,

interestAreaInitial: selectedPiece.name === '関心領域'
  ? false
  : pieces.some((area) =>
      area.name === '関心領域' &&
      (
        (row === area.row && col === area.col) ||
        (row === area.row - 1 && col === area.col) ||
        (row === area.row + 1 && col === area.col) ||
        (row === area.row && col === area.col - 1) ||
        (row === area.row && col === area.col + 1)
      )
    ),

    row,
    col,
    side: playerSide,
    ...(selectedPiece.name === 'エスター' ? { estherMoves: [] } : {}),
    fromHand: undefined,
    handIndex: undefined,
  },
]

if (selectedPiece.name === 'ブゴニア') {
  const invasionTargets = nextPieces.slice(0, -1)
  const invasionCount = Math.ceil(invasionTargets.length / 2)
  const selectedTargets = []

  while (selectedTargets.length < invasionCount) {
    const index = Math.floor(Math.random() * invasionTargets.length)
    selectedTargets.push(invasionTargets.splice(index, 1)[0])
  }

  nextPieces = nextPieces.map((piece) =>
    selectedTargets.includes(piece)
      ? { ...piece, name: 'タイタニック', image: titanic }
      : piece
  )
}

if (selectedPiece.name === 'バックルームズ') {
  const direction = playerSide === 'opponent' ? 1 : -1

  const warpRow = row + direction * 2

  if (
    warpRow >= 0 &&
    warpRow <= 8 &&
    !nextPieces.some(
      piece => piece.row === warpRow && piece.col === col
    )
  ) {
    const warpZone = {
      row: warpRow,
      col: col,
    }

    nextPieces = nextPieces.map(piece =>
      piece.name === 'バックルームズ' &&
      piece.row === row &&
      piece.col === col
        ? { ...piece, warpZone }
        : piece
    )
  }
}

const nextPlayerHand = playerHand.filter(
  (_, index) => index !== selectedPiece.handIndex
)

setPieces(nextPieces)
setPlayerHand(nextPlayerHand)



const nextDoubleMoves = Math.max(0, squidDoubleMoves - 1)
setSquidDoubleMoves(nextDoubleMoves)

const nextTurn = nextDoubleMoves > 0
  ? turn
  : turn === 'player' ? 'opponent' : 'player'

updateGameState(
  nextPieces,
  nextTurn,
  nextPlayerHand ?? playerHand,
  {
    ...mistMoveCount,
    [playerSide]: mistMoveCount[playerSide] + (
      selectedPiece?.name === 'ミスト' ? 1 : 0
    ),
  },
  false,
  null
)

    setSelectedPiece(null)

    if (selectedPiece?.name === 'デスノート') {
  setDeathNoteLocked(false)
}

if (!roomId) {
  setTurn(nextTurn)
}

return
  }

 if (
  selectedPiece &&
  piece &&
  piece !== selectedPiece &&
  pieces.some((area) =>
    area.name === '関心領域' &&
    (
      (piece.row === area.row && piece.col === area.col) ||
      (piece.row === area.row - 1 && piece.col === area.col) ||
      (piece.row === area.row + 1 && piece.col === area.col) ||
      (piece.row === area.row && piece.col === area.col - 1) ||
      (piece.row === area.row && piece.col === area.col + 1)
    )
  )
) return

  if (
  legalMoves.some((move) => move.row === row && move.col === col)
) {

  if (isBrokenGlass) return

if (
  isGlassBridge &&
  squidGlassBridge.safeSides[row] !== glassSide
) {
 const nextPieces = pieces.filter(
  (p) =>
    p !== selectedPiece &&
    !(p.row === row && p.col === col)
)

const fallenTitanic = pieces.some(
  (p) =>
    p.row === selectedPiece.row &&
    p.col === selectedPiece.col &&
    p.name === 'タイタニック'
)

const capturedTitanic = pieces.some(
  (p) =>
    p.row === row &&
    p.col === col &&
    p.name === 'タイタニック' &&
    (p.side ?? 'player') !== (selectedPiece.side ?? 'player')
)

if (fallenTitanic) {
  setResult(reverseWinCondition ? '勝利' : '敗北')
}

if (capturedTitanic) {
  setResult(reverseWinCondition ? '敗北' : '勝利')
}

  const nextBridge = {
    ...squidGlassBridge,
    broken: [
      ...squidGlassBridge.broken,
      { row, side: glassSide },
    ],
  }

  setPieces(nextPieces)
  setSquidGlassBridge(nextBridge)



  const nextDoubleMoves = Math.max(0, squidDoubleMoves - 1)
setSquidDoubleMoves(nextDoubleMoves)

const nextTurn = nextDoubleMoves > 0
  ? turn
  : turn === 'player' ? 'opponent' : 'player'

  updateGameState(
  nextPieces,
  nextTurn,
  playerHand,
  mistMoveCount,
  false,
  null,
  funnyGameNextTarget,
  squidDarumaSignal,
  nextBridge
)

  setSelectedPiece(null)

  if (!roomId) {
    setTurn(nextTurn)
  }

  return
}

    playSyogiSound()

 if (selectedPiece?.name === 'ミスト' && selectedPiece?.side !== 'opponent') {
  setMistMoveCount((count) => ({
    ...count,
    [playerSide]: count[playerSide] + 1,
  }))
}

const trapCubeCaptured =
  pieces.find(
    (p) =>
      p.name === 'CUBE' &&
      p.row === row &&
      p.col === col &&
      (
  (p.side === playerSide && p.col === trapCube) ||
  (p.side !== playerSide && p.col === opponentTrapCube)
) &&
      (p.side ?? 'player') !== (selectedPiece?.side ?? 'player')
  )



  const capturedPieces = pieces.filter((p) => {
  return (
    p.row === row &&
    p.col === col &&
    !(p.name === '白鯨' && p.whaleHidden) &&
        !(selectedPiece.name === '白鯨' && selectedPiece.whaleHidden) &&
    (
  selectedPiece.name === 'ファニーゲーム'
    ? (
        funnyGameNextTarget === 'own'
          ? (p.side ?? 'player') === (selectedPiece.side ?? 'player')
          : (p.side ?? 'player') !== (selectedPiece.side ?? 'player')
      )
    : (p.side ?? 'player') !== (selectedPiece.side ?? 'player')
) &&
p.name !== 'ファニーゲーム' &&
!pieces.some((area) =>
  area.name === '関心領域' &&
  (
(p.row === area.row && p.col === area.col) ||
(p.row === area.row - 1 && p.col === area.col) ||
(p.row === area.row + 1 && p.col === area.col) ||
(p.row === area.row && p.col === area.col - 1) ||
(p.row === area.row && p.col === area.col + 1)
  )
)
  )
})

const nextFunnyGameNextTarget =
  selectedPiece.name === 'ファニーゲーム' && capturedPieces.length > 0
    ? (funnyGameNextTarget === 'own' ? 'enemy' : 'own')
    : funnyGameNextTarget

if (nextFunnyGameNextTarget !== funnyGameNextTarget) {
  setFunnyGameNextTarget(nextFunnyGameNextTarget)
}

if (
  capturedPieces.some((captured) => captured.name === 'タイタニック') ||
  (
    reverseWinCondition &&
    selectedPiece.name === 'タイタニック' &&
    capturedPieces.length > 0
  )
) {
  setResult('勝利')
}

if (
  reverseWinCondition &&
  selectedPiece.name === 'タイタニック' &&
  capturedPieces.length > 0
) {
  setResult('勝利')
}


let nextPlayerHand = playerHand

if (selectedPiece?.name === 'ゾディアック') {
  const newHand = capturedPieces.flatMap((captured) =>
  captured.name === '国宝' || captured === trapCubeCaptured
    ? []
    : [captured]
)

  nextPlayerHand = [...playerHand, ...newHand]
  setPlayerHand(nextPlayerHand)
}

if (capturedPieces.some((captured) => captured.name === '国宝')) {
  const kokuhou = capturedPieces.find((captured) => captured.name === '国宝')

  nextPlayerHand = [
    ...nextPlayerHand,
    { ...kokuhou, name: '吉沢亮', image: yoshizawa },
    { ...kokuhou, name: '横浜流星', image: ryusei },
  ]

  setPlayerHand(nextPlayerHand)
}

const jawsTrapHit =
  selectedStage === 'ジョーズ' &&
  (
    (selectedPiece.side ?? 'player') === 'player'
      ? jawsOpponentTrapCell.some(trap =>
          trap.row === row && trap.col === col
        )
      : jawsTrapCell.some(trap =>
          trap.row === row && trap.col === col
        )
  )


const spiderWebTrapHit =
  selectedStage === 'スパイダーマン' &&
  (
    (selectedPiece.side ?? 'player') === 'player'
      ? spiderWebTraps.opponent.some(trap =>
          trap.row === row && trap.col === col
        )
      : spiderWebTraps.player.some(trap =>
          trap.row === row && trap.col === col
        )
  )

  const nextSpiderWebTrappedPiece = spiderWebTrapHit
  ? {
      name: selectedPiece.name,
      side: selectedPiece.side ?? 'player',
      row,
      col,
    }
  : spiderWebTrappedPiece

const nextJawsBlood = jawsTrapHit
  ? [
      ...jawsBlood,
      ...(
        jawsBlood.some(
          blood => blood.row === row && blood.col === col
        )
          ? []
          : [{ row, col }]
      ),
    ]
  : jawsBlood

let nextPieces = pieces
  .filter(
    (p) =>
      !capturedPieces.includes(p) &&
    !(jawsTrapHit && p === selectedPiece) &&
    
!(roomId && squidDarumaPending && turn === playerSide && p === selectedPiece) &&
p !== trapCubeCaptured &&
            !(
  reverseWinCondition &&
  selectedPiece.name === 'タイタニック' &&
  capturedPieces.length > 0 &&
  p === selectedPiece
) &&
      !(trapCubeCaptured && p === selectedPiece)
  )
  .map((p) =>
    p === selectedPiece
      ? {
          ...p,
          row,
          col,
                    interestAreaEntered:
            p.interestAreaEntered ||
            pieces.some((area) =>
              area.name === '関心領域' &&
              (
                (p.row === area.row && p.col === area.col) ||
                (p.row === area.row - 1 && p.col === area.col) ||
                (p.row === area.row + 1 && p.col === area.col) ||
                (p.row === area.row && p.col === area.col - 1) ||
                (p.row === area.row && p.col === area.col + 1) ||
                (row === area.row && col === area.col) ||
                (row === area.row - 1 && col === area.col) ||
                (row === area.row + 1 && col === area.col) ||
                (row === area.row && col === area.col - 1) ||
                (row === area.row && col === area.col + 1)
              )
            ),
          direction: selectedPiece.direction,
          absorbedMoves:
            p.name === '武器人間' && capturedPieces.length > 0
              ? [capturedPieces[0].name]
              : p.absorbedMoves,
          ...(p.name === 'ミミ' && (
            (p.side === 'player' && row <= 2) ||
            (p.side === 'opponent' && row >= 6)
          )
            ? { name: 'サイコ・ゴアマン', image: psychoGoreman }
            : {})
        }
      : p
  )

  const darumaTitanicFell =
  roomId &&
  squidDarumaPending &&
  turn === playerSide &&
  selectedPiece.name === 'タイタニック'

  nextPieces = nextPieces.map((piece) => {
  if (piece.name !== 'エスター') return piece

  const currentMoves = piece.estherMoves || []
  const candidates = []

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const alreadyAdded = currentMoves.some(
        (move) => move.row === r && move.col === c
      )

      const occupied = nextPieces.some(
        (p) => p.row === r && p.col === c
      )

      if (!alreadyAdded && !occupied) {
        candidates.push({ row: r, col: c })
      }
    }
  }

  if (candidates.length === 0) return piece

  const growth = candidates[
    Math.floor(Math.random() * candidates.length)
  ]

  return {
    ...piece,
    estherMoves: [...currentMoves, growth]
  }
})

const backroomsPortal = nextPieces.find(
  (p) => p.name === 'バックルームズ' && p.warpZone
)

if (
  backroomsPortal &&
  backroomsPortal.warpZone.row === row &&
  backroomsPortal.warpZone.col === col
) {
  const emptySquares = []

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (!nextPieces.some((p) => p.row === r && p.col === c)) {
        emptySquares.push({ row: r, col: c })
      }
    }
  }

  if (emptySquares.length > 0) {
    const destination =
      emptySquares[Math.floor(Math.random() * emptySquares.length)]

    nextPieces = nextPieces.map((p) =>
      p.name === selectedPiece.name &&
      (p.side ?? 'player') === (selectedPiece.side ?? 'player') &&
      p.row === row &&
      p.col === col
        ? { ...p, row: destination.row, col: destination.col }
        : p
    )
  }
}

setPieces(nextPieces)

if (jawsTrapHit) {
  await updateGameState(
    nextPieces,
    turn === 'player' ? 'opponent' : 'player',
    playerHand,
    mistMoveCount,
    false,
    null,
    funnyGameNextTarget,
    squidDarumaSignal,
    squidGlassBridge,
    squidDarumaPending,
    true
  )
}

if (jawsTrapHit) {
  setJawsBlood(nextJawsBlood)
  setJawsAttackCell({ row, col })

  const nextJawsTrapCell =
    (selectedPiece.side ?? 'player') === 'opponent'
      ? jawsTrapCell.filter(trap =>
          !(trap.row === row && trap.col === col)
        )
      : jawsTrapCell

  const nextJawsOpponentTrapCell =
    (selectedPiece.side ?? 'player') === 'player'
      ? jawsOpponentTrapCell.filter(trap =>
          !(trap.row === row && trap.col === col)
        )
      : jawsOpponentTrapCell

  setJawsTrapCell(nextJawsTrapCell)
  setJawsOpponentTrapCell(nextJawsOpponentTrapCell)

  await syncJawsState(
    undefined,
    { row, col },
    nextJawsTrapCell,
    nextJawsOpponentTrapCell,
    nextJawsBlood
  )

  setTimeout(() => {
    setJawsAttackCell(null)
    syncJawsState(undefined, null)
  }, 200)
}

if (spiderWebTrapHit) {
  const nextSpiderWebTraps = {
    player:
      (selectedPiece.side ?? 'player') === 'opponent'
        ? spiderWebTraps.player.filter(trap =>
            !(trap.row === row && trap.col === col)
          )
        : spiderWebTraps.player,
    opponent:
      (selectedPiece.side ?? 'player') === 'player'
        ? spiderWebTraps.opponent.filter(trap =>
            !(trap.row === row && trap.col === col)
          )
        : spiderWebTraps.opponent,
  }

  setSpiderWebTraps(nextSpiderWebTraps)
  setSpiderWebTrappedPiece(nextSpiderWebTrappedPiece)

  await syncJawsState(
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    nextSpiderWebTraps,
    nextSpiderWebTrappedPiece
  )
}

if (darumaTitanicFell) {
  setResult('敗北')
}

if (
  reverseWinCondition &&
  trapCubeCaptured &&
  selectedPiece.name === 'タイタニック'
) {
  setResult('勝利')
}

const nextDoubleMoves = Math.max(0, squidDoubleMoves - 1)
setSquidDoubleMoves(nextDoubleMoves)

const nextTurn = squidDarumaPending
  ? (turn === 'player' ? 'opponent' : 'player')
  : nextDoubleMoves > 0
    ? turn
    : roomId && nextPieces.some(
        (p) =>
          p.name === 'ファニーゲーム' &&
          (p.side ?? 'player') === playerSide
      )
      ? 'funnyGame'
      : turn === 'player' ? 'opponent' : 'player'

      if (
  !spiderWebTrapHit &&
  spiderWebTrappedPiece &&
  spiderWebTrappedPiece.side === turn
) {
  setSpiderWebTrappedPiece(null)

  await syncJawsState(
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    null
  )
}

updateGameState(
  nextPieces,
  nextTurn,
  nextPlayerHand ?? playerHand,
  {
    ...mistMoveCount,
    [playerSide]: mistMoveCount[playerSide] + (
      selectedPiece?.name === 'ミスト' ? 1 : 0
    ),
  },
  capturedPieces.some((captured) => captured.name === 'タイタニック') || darumaTitanicFell,
capturedPieces.some((captured) => captured.name === 'タイタニック')
  ? playerSide
  : darumaTitanicFell
    ? (playerSide === 'player' ? 'opponent' : 'player')
    : null,
    nextFunnyGameNextTarget,
  squidDarumaSignal,
  squidGlassBridge,
  false
)

if (selectedPiece?.name === 'デスノート') {
  setDeathNoteLocked(false)
}

setSelectedPiece(null)

if (!roomId) {
  setTurn(nextTurn)
}
  }
}}

>

{pieces.some(
  (p) =>
    p.name === 'バックルームズ' &&
    p.warpZone?.row === row &&
    p.warpZone?.col === col
) && (
  <div
    className="warp-zone"
    style={{
      top: '14%',
      left: '14%',
    }}
  />
)}

{jawsBlood.some(
  bloodCell => bloodCell.row === row && bloodCell.col === col
) && (
  <img
    src={blood}
    alt=""
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      pointerEvents: 'none',
      zIndex: 20,
    }}
  />
)}

{jawsAttackCell?.row === row &&
 jawsAttackCell?.col === col && (
  <img
    src={shark2}
    alt=""
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      pointerEvents: 'none',
      zIndex: 25,
    }}
  />
)}
  
{squarePieces
  .slice()
  .sort((a, b) =>
    (a.name === '白鯨' && a.whaleHidden ? -1 : 0) -
    (b.name === '白鯨' && b.whaleHidden ? -1 : 0)
  )
  .map((displayPiece, index) => {
    const isHiddenWhale =
      displayPiece.name === '白鯨' && displayPiece.whaleHidden

    const isUnderlay =
      isHiddenWhale && squarePieces.length > 1

     const isStacked = squarePieces.length > 1
const stackCount = squarePieces.length
      
    if (
      displayPiece.name === 'ミスト' &&
      (displayPiece.side ?? 'player') !== playerSide &&
      mistMoveCount[displayPiece.side ?? 'player'] < 10
    ) {
      return null
    }

    return (
      <img
        key={`${displayPiece.name}-${displayPiece.side}-${index}`}
        className={`${'piece-image'} ${displayPiece.name === 'ウォーゲーム' ? 'war-game-piece' : ''} ${displayPiece.side === 'opponent' ? 'opponent-piece' : ''} ${!selectedPiece?.fromHand && selectedPiece?.row === displayPiece.row && selectedPiece?.col === displayPiece.col ? 'selected' : ''} ${displayPiece.name === 'CUBE' &&
          (
            (playerSide === 'player' && displayPiece.side !== 'opponent' && displayPiece.col === trapCube) ||
            (playerSide === 'opponent' && displayPiece.side === 'opponent' && displayPiece.col === trapCube)
          ) ? 'trap-cube' : ''}`}
        style={{
  zIndex: isUnderlay ? 1 : index + 2,
  width: displayPiece.name === 'セトカン'
  ? '100%'
  : isStacked ? '70%' : undefined,
height: displayPiece.name === 'セトカン'
  ? '100%'
  : isStacked ? '70%' : undefined,
  objectFit: 'contain',
  position: isStacked ? 'absolute' : undefined,
left: isStacked ? (index === 0 ? '0%' : '30%') : undefined,
top: isStacked ? '15%' : undefined,
filter: reverseWinCondition && displayPiece.name === 'タイタニック'
  ? 'drop-shadow(0 0 8px #c000ff) drop-shadow(0 0 14px #c000ff)'
  : undefined,
}}
        src={
          isUnderlay
            ? whiteWhale3
            : isHiddenWhale
              ? whiteWhale2
              : displayPiece.image
        }
        alt={displayPiece.name}
        onClick={() => {
          if (result) return
          if (screen !== 'game') return
          if (turn === 'funnyGame') return
          if (piece?.name === 'ファニーゲーム') return
          if ((displayPiece.side ?? 'player') !== playerSide) return
          if ((displayPiece.side ?? 'player') !== turn) return
          if (
  spiderWebTrappedPiece &&
  spiderWebTrappedPiece.name === displayPiece.name &&
  spiderWebTrappedPiece.side === (displayPiece.side ?? 'player') &&
  spiderWebTrappedPiece.row === displayPiece.row &&
  spiderWebTrappedPiece.col === displayPiece.col
) return

          setSelectedPiece(displayPiece)
        }}
      />
    )
  })}


            </div>
          )
            })}

        {selectedStage === 'ジョーズ' && activeSharkAttack && (
          <img
            src={activeSharkAttack}
            className="shark-attack-overlay"
            alt=""
          />
        )}
      </div>
            <div className="hand-box">
  {playerHand.map((piece, index) => (
    <img
  key={index}
  className="hand-piece"
  src={piece.image}
  alt={piece.name}
  onClick={() => {
  if (turn !== playerSide) return
  setSelectedPiece({ ...piece, fromHand: true, handIndex: index })
}}
/>
  ))}
</div>

{selectedPiece?.name === '白鯨' && !selectedPiece.fromHand && (
  <div>
    {!selectedPiece.whaleHidden && !selectedPiece.whaleSurfaced && (
      <button
  style={{
    padding: '14px 28px',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#f5d77a',
    background: 'linear-gradient(145deg, #29251b, #080808)',
    border: '3px solid #c5a34a',
    borderRadius: '8px',
    boxShadow: '0 4px 0 #6d5422, 0 5px 10px #000',
    cursor: 'pointer',
  }}
  onClick={() => {
        const nextPieces = pieces.map((piece) =>
          piece.name === '白鯨' &&
          piece.row === selectedPiece.row &&
          piece.col === selectedPiece.col &&
          (piece.side ?? 'player') === (selectedPiece.side ?? 'player')
            ? { ...piece, whaleHidden: true }
            : piece
        )

        setPieces(nextPieces)
        setSelectedPiece((piece) => ({
          ...piece,
          whaleHidden: true,
        }))
        updateGameState(
          nextPieces,
          turn,
          playerHand,
          mistMoveCount,
          false,
          null
        )
      }}>
        鯨隠
      </button>
    )}


    {selectedPiece.whaleHidden &&
  pieces.filter(
    (piece) =>
      piece.row === selectedPiece.row &&
      piece.col === selectedPiece.col
  ).length === 1 && (
      <button
  style={{
    padding: '14px 28px',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#8eeaff',
    background: 'linear-gradient(145deg, #102c3b, #050d15)',
    border: '3px solid #43bde0',
    borderRadius: '8px',
    boxShadow: '0 4px 0 #17617a, 0 5px 10px #000',
    cursor: 'pointer',
  }}
  onClick={() => {
        const nextPieces = pieces.map((piece) =>
          piece.name === '白鯨' &&
          piece.row === selectedPiece.row &&
          piece.col === selectedPiece.col &&
          (piece.side ?? 'player') === (selectedPiece.side ?? 'player')
            ? {
                ...piece,
                whaleHidden: false,
                whaleSurfaced: true,
              }
            : piece
        )

        setPieces(nextPieces)
        setSelectedPiece((piece) => ({
          ...piece,
          whaleHidden: false,
          whaleSurfaced: true,
        }))
        updateGameState(
          nextPieces,
          turn,
          playerHand,
          mistMoveCount,
          false,
          null
        )
      }}>
        浮上
      </button>
    )}

    {selectedPiece.whaleSurfaced && (
      <button
  disabled
  style={{
    padding: '14px 28px',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#888',
    background: 'linear-gradient(145deg, #292929, #111)',
    border: '3px solid #555',
    borderRadius: '8px',
    boxShadow: '0 4px 0 #333',
    cursor: 'not-allowed',
  }}
>
        浮上済み
      </button>
    )}
  </div>
)}

{selectedPiece?.name === '嘘喰い' &&
  !selectedPiece.fromHand &&
  !reverseWinCondition && (
  <button
    onClick={() => {
  setReverseWinCondition(true)
  setSelectedPiece(null)
  setTurn('opponent')
}}
    style={{
      padding: '14px 28px',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#e7b5ff',
      background: 'linear-gradient(145deg, #321044, #08000d)',
      border: '3px solid #b45be8',
      borderRadius: '8px',
      boxShadow: '0 4px 0 #64218a, 0 5px 10px #000',
      cursor: 'pointer',
    }}
  >
    あちらべこちらべ
  </button>
)}

{selectedStage === 'バック・トゥ・ザ・フューチャー' && (
  <button
  className={!deloreanUsed ? 'delorean-logo-blink' : ''}
onClick={async () => {
  if (deloreanUsed) return

  setDeloreanUsed(true)
  setShowDeloreanVideo(true)

  if (roomId) {
    const { data } = await supabase
      .from('game')
      .select('game_state')
      .eq('room_id', roomId)
      .single()

if (data) {
  const result = simulateDeloreanMoves(
    data.game_state.pieces,
    data.game_state.turn
  )

  await supabase
    .from('game')
    .update({
      game_state: {
        ...data.game_state,
        pieces: result.pieces,
        turn: result.turn,
        deloreanSignal: (data.game_state.deloreanSignal ?? 0) + 1,
        deloreanPlayerSide: playerSide,
      },
    })
    .eq('room_id', roomId)

  setPieces(result.pieces)
  setTurn(result.turn)
}
  }
}}
disabled={deloreanUsed}
    style={{
      padding: 0,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
    }}
  >
    <img
      src={backToTheFutureLogo}
      alt="Back to the Future"
      style={{
        width: '180px',
        height: 'auto',
        objectFit: 'contain',
      }}
    />
  </button>
  
)}

{showDeloreanVideo && (
  <div style={{
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    background: 'black',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }}>
    <video
  ref={deloreanVideoRef}
  src={deloreanVideo}
  autoPlay
  muted
  playsInline
  onLoadedData={(e) => {
    e.currentTarget.muted = true
    e.currentTarget.play().catch(() => {})

    const audio = deloreanAudioRef.current
    audio.currentTime = 0
    audio.play().catch(() => {})
  }}
  onEnded={() => {
    setShowDeloreanVideo(false)
  }}
  style={{
    width: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  }}
/>
  </div>
)}


  {selectedPiece?.name === 'イカゲーム' && !selectedPiece.fromHand && (
  <div style={{
    display: 'flex',
    flexDirection: 'row',
    gap: '12px',
    justifyContent: 'center',
    margin: '14px 0',
    padding: '12px',
    background: '#151515',
    border: '2px solid #9BE7B0',
    borderRadius: '8px',
  }}>
    {['だるまさんがころんだ', '綱引き', 'ガラス橋'].map((name, index) => (
      <button
        key={name}
 disabled={
  index === 0
    ? squidDarumaUsed
    : index === 1
      ? squidTugUsed
      : squidBridgeUsed
}
onClick={() => {
  setSquidTugSelectMode(false)
  setSquidBridgeSelectMode(false)

if (index === 0) {
  setShowSquidDarumaVideo(true)
  setSquidDarumaUsed(true)
  setSquidDarumaSignal((prev) => prev + 1)
  setSelectedPiece(null)

  if (roomId) {
    setSquidDarumaPending(true)

    updateGameState(
            pieces,
      turn === 'player' ? 'opponent' : 'player',
      playerHand,
      mistMoveCount,
      false,
      null,
      funnyGameNextTarget,
      squidDarumaSignal + 1,
      squidGlassBridge,
      true
    )
  }
}

  if (index === 1) {
    setSquidTugSelectMode(true)
  }

  if (index === 2) {
    setSquidBridgeSelectMode(true)
  }
}}
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: '76px',
          padding: '10px 5px',
          background: 'linear-gradient(145deg, #a91d38, #5b0b1d)',
          color: '#fff',
          border: '2px solid #ed526c',
          borderRadius: '6px',
          boxShadow: '0 4px 0 #390814',
          fontSize: '15px',
          fontWeight: 'bold',
          lineHeight: 1.5,
          cursor: 'not-allowed',
        }}
      >
      <div style={{
  height: '30px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '20px',
  lineHeight: '30px',
  marginBottom: '3px',
  
}}>
  {['○', '△', '□'][index]}
</div>
        <div style={{
  height: '54px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
}}>
  {name}
</div>
      </button>
    ))}
  </div>
)}

{selectedPiece?.name === 'ミッドサマー' && !selectedPiece.fromHand && (
  <button
    style={{
      padding: '14px 28px',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#f5d77a',
      background: 'linear-gradient(145deg, #542b18, #160b08)',
      border: '3px solid #d9a441',
      borderRadius: '8px',
      boxShadow: '0 4px 0 #75451e, 0 5px 10px #000',
      cursor: 'pointer',
    }}
    onClick={() => {
      setMidsummerSacrificeMode(true)
    }}
  >
    祝祭
  </button>
)}

{selectedPiece?.name === 'デスノート' && !selectedPiece.fromHand && !deathNoteLocked && (
  <button
    style={{
      padding: '14px 28px',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#d9a6ff',
      background: 'linear-gradient(145deg, #210b2b, #050505)',
      border: '3px solid #8b45b5',
      borderRadius: '8px',
      boxShadow: '0 4px 0 #4b1d65, 0 5px 10px #000',
      cursor: 'pointer',
    }}
 onClick={() => {
  createDeathNoteLetters()
  setShowDeathNoteBoard(true)
}}
  >
    DEATH NOTE
  </button>
)}
{showDeathNoteBoard && <div style={{color: 'red'}}>表示テスト</div>}
{showDeathNoteBoard && (
  <div
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: 10000,
      background: 'rgba(0,0,0,0.9)',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignContent: 'center',
      gap: '4px',
padding: '8px',
    }}
  >

{roomId ? (
  <div
    style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    }}
  >
<div
  style={{
    position: 'relative',
    display: 'inline-block',
  }}
>
  <img
    src={note}
    alt="DEATH NOTE"
    style={{
      display: 'block',
      maxWidth: '95%',
      maxHeight: '75vh',
      objectFit: 'contain',
    }}
  />

<svg
  viewBox="0 0 400 600"
  onPointerDown={() => {
    if (turn !== 'player') return
  setIsDeathNoteDrawing(true)
  clearTimeout(deathNoteStrokeTimerRef.current)
  setDeathNoteStroke((prev) => [...prev, []])
}}
onPointerUp={() => {
  setIsDeathNoteDrawing(false)

  clearTimeout(deathNoteStrokeTimerRef.current)

  deathNoteStrokeTimerRef.current = setTimeout(() => {
    if (checkDeathNoteStroke(deathNoteStroke)) {
  setDeathNoteCharIndex((index) => index + 1)
  setDeathNoteTime(10)

  setTurn((currentTurn) => {
    if (currentTurn === 'player') return 'opponent'

    return pieces.some((piece) => piece.name === 'ファニーゲーム')
      ? 'funnyGame'
      : 'player'
  })
}

    setDeathNoteStroke([])
  }, 1000)
}}
onPointerLeave={() => setIsDeathNoteDrawing(false)}

onPointerMove={(event) => {
  if (!isDeathNoteDrawing) return

  const rect = event.currentTarget.getBoundingClientRect()

  const x = (event.clientX - rect.left) / rect.width * 400
  const y = (event.clientY - rect.top) / rect.height * 600

  if (x < 0 || x > 400 || y < 0 || y > 600) {
  setDeathNoteStroke([])
  setIsDeathNoteDrawing(false)
  return
}

  setDeathNoteStroke((prev) => {
  const updated = [...prev]
  updated[updated.length - 1] = [
    ...(updated[updated.length - 1] || []),
    { x, y },
  ]
  return updated
})
}}

  style={{
    position: 'absolute',
    top: '8%',
    right: '9%',
    width: '42%',
    height: '82%',
    overflow: 'visible',
    touchAction: 'none',
  }}
>
{Array.from(deathNoteNames[0]?.name || '')[deathNoteCharIndex] && (
  <text
    x="200"
    y="300"
    textAnchor="middle"
    dominantBaseline="middle"
    fontSize="300"
    fontWeight="900"
    fill="none"
    stroke="#777"
    strokeWidth="8"
    strokeDasharray="3 8"
    strokeLinecap="round"
  >
    {Array.from(deathNoteNames[0]?.name || '')[deathNoteCharIndex]}
  </text>
)}
  {deathNoteStroke.map((stroke, index) => (
  <polyline
    key={index}
    points={stroke.map((point) => `${point.x},${point.y}`).join(' ')}
    fill="none"
    stroke="#d94bff"
    strokeWidth="12"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
))}
</svg>
</div>

    <div
      style={{
        color: '#ff5555',
        fontSize: '28px',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: '8px',
      }}
    >
      残り時間：{deathNoteTime}秒
    </div>
  </div>
) : (

    deathNoteLetters.map((letter) => (
      <button
  key={letter.id}
 onClick={() => {
  if (usedDeathNoteLetters.includes(letter.id)) return
  if (deathNoteSelected.length >= 7) return

  const next = [...deathNoteSelected, letter.char]
  const selectedName = next.join('')

  const enemyPieces = pieces.filter(
    (piece) =>
      (piece.side ?? 'player') !== (selectedPiece.side ?? 'player') &&
      piece.name !== 'タイタニック'
  )

  const targets = enemyPieces.filter(
  (piece) =>
    (piece.name === 'CUBE' ? 'キューブ' : piece.name.replace(/・/g, '')) === selectedName
)

 const hasMatchingName = enemyPieces.some(
  (piece) =>
    (piece.name === 'CUBE' ? 'キューブ' : piece.name)
      .replace(/・/g, '')
      .startsWith(selectedName)
)

  setUsedDeathNoteLetters((prev) => [...prev, letter.id])

  if (targets.length > 0) {
  setPieces((current) =>
    current.filter((piece) => !targets.includes(piece))
  )
  setDeathNoteSelected([])
  setShowDeathNoteBoard(false)
  setDeathNoteLocked(true)
} else if (!hasMatchingName || next.length >= 7) {
    setDeathNoteSelected([])
    setDeathNoteLocked(true)
    setShowDeathNoteBoard(false)
  } else {
  setDeathNoteSelected(next)

  setTurn((currentTurn) => {
    if (currentTurn === 'player') return 'opponent'

    return pieces.some((piece) => piece.name === 'ファニーゲーム')
      ? 'funnyGame'
      : 'player'
  })

  setDeathNoteTime(10)
  setShowDeathNoteBoard(false)
  return
}

  setTurn((currentTurn) => {
    if (currentTurn === 'player') return 'opponent'

    return pieces.some((piece) => piece.name === 'ファニーゲーム')
      ? 'funnyGame'
      : 'player'
  })

  setDeathNoteTime(10)
}}
  disabled={usedDeathNoteLetters.includes(letter.id)}
  style={{
    width: '36px',
height: '36px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: usedDeathNoteLetters.includes(letter.id) ? '#555' : '#f5f0df',
    color: usedDeathNoteLetters.includes(letter.id) ? '#999' : '#111',
    border: '2px solid #8b45b5',
    borderRadius: '5px',
    fontSize: '24px',
    fontWeight: 'bold',
  }}
>
        {letter.char}
      </button>
    )))}

<div
  style={{
    width: '100%',
    color: '#fff',
    fontSize: '24px',
    textAlign: 'center',
    marginTop: '20px',
  }}
>


  {deathNoteSelected.join('・')}
</div>



  </div>
)}

          </div>



    )}
  </>
  )
}

export default App