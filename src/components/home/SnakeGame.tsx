"use client"
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef, useCallback } from 'react';

interface Position {
  x: number;
  y: number;
}

type Direction = 'up' | 'down' | 'left' | 'right';

const OPPOSITE: Record<Direction, Direction> = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left',
};
const MAX_QUEUED_TURNS = 2;

const GRID_COLS = 24;
const GRID_ROWS = 40;
const CELL_SIZE = 10;
const WIN_SCORE = 10;

const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 12 }, { x: 10, y: 13 }, { x: 10, y: 14 },
  { x: 10, y: 15 }, { x: 10, y: 16 }, { x: 10, y: 17 },
  { x: 10, y: 18 }, { x: 11, y: 18 }, { x: 12, y: 18 },
  { x: 13, y: 18 }, { x: 14, y: 18 }, { x: 15, y: 18 },
  { x: 15, y: 19 }, { x: 15, y: 20 }, { x: 15, y: 21 },
  { x: 15, y: 22 }, { x: 15, y: 23 }, { x: 15, y: 24 },
];

const INITIAL_FOOD: Position = { x: 10, y: 5 };

function getRandomFood(snake: Position[]): Position {
  let candidate: Position;
  let attempts = 0;
  do {
    candidate = {
      x: Math.floor(Math.random() * GRID_COLS),
      y: Math.floor(Math.random() * GRID_ROWS),
    };
    attempts++;
  } while (
    attempts < 200 &&
    snake.some(seg => seg.x === candidate.x && seg.y === candidate.y)
  );
  return candidate;
}

const SnakeGame = () => {
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [congratsVisible, setCongratsVisible] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snakeRef = useRef<Position[]>(INITIAL_SNAKE.map(p => ({ ...p })));
  const foodRef = useRef<Position>({ ...INITIAL_FOOD });
  const directionRef = useRef<Direction>('up');
  // Turns wait here and run one per tick, so two quick turns can't reverse the snake into itself.
  const turnQueueRef = useRef<Direction[]>([]);
  const gameIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw food
    const food = foodRef.current;
    if (food.x >= 0 && food.y >= 0) {
      ctx.save();
      ctx.fillStyle = '#43D9AD';
      ctx.shadowColor = '#43D9AD';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(
        food.x * CELL_SIZE + CELL_SIZE / 2,
        food.y * CELL_SIZE + CELL_SIZE / 2,
        CELL_SIZE * 0.42,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();
    }

    // Draw snake
    const snake = snakeRef.current;
    const len = snake.length;
    snake.forEach((segment, index) => {
      const alpha = Math.max(0.15, 1 - index / len);
      ctx.fillStyle = `rgba(67, 217, 173, ${alpha})`;
      const px = segment.x * CELL_SIZE;
      const py = segment.y * CELL_SIZE;

      if (index === 0) {
        const r = 4;
        const dir = directionRef.current;
        const radii: [number, number, number, number] =
          dir === 'up'
            ? [r, r, 0, 0]
            : dir === 'down'
              ? [0, 0, r, r]
              : dir === 'left'
                ? [r, 0, 0, r]
                : [0, r, r, 0];
        ctx.beginPath();
        ctx.roundRect(px, py, CELL_SIZE, CELL_SIZE, radii);
        ctx.fill();
      } else {
        ctx.fillRect(px, py, CELL_SIZE, CELL_SIZE);
      }
    });
  }, []);

  const stopLoop = useCallback(() => {
    if (gameIntervalRef.current) {
      clearInterval(gameIntervalRef.current);
      gameIntervalRef.current = null;
    }
  }, []);

  const moveSnake = useCallback(() => {
    const newSnake = [...snakeRef.current];
    const head = { ...newSnake[0] };
    directionRef.current = turnQueueRef.current.shift() ?? directionRef.current;

    switch (directionRef.current) {
      case 'up':
        head.y--;
        break;
      case 'down':
        head.y++;
        break;
      case 'left':
        head.x--;
        break;
      case 'right':
        head.x++;
        break;
    }

    if (
      head.x < 0 ||
      head.x >= GRID_COLS ||
      head.y < 0 ||
      head.y >= GRID_ROWS ||
      newSnake.some(segment => segment.x === head.x && segment.y === head.y)
    ) {
      stopLoop();
      setGameOver(true);
      setGameStarted(false);
      setIsPaused(false);
      setAnnouncement('Game over. Press Space or Play Again to restart.');
      return;
    }

    newSnake.unshift(head);

    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      setScore(prev => {
        const newScore = prev + 1;
        if (newScore >= WIN_SCORE) {
          stopLoop();
          setCongratsVisible(true);
          setGameStarted(false);
          setIsPaused(false);
          foodRef.current = { x: -1, y: -1 };
          setAnnouncement(`Well done! You collected all ${WIN_SCORE} apples.`);
        } else {
          foodRef.current = getRandomFood(newSnake);
          setAnnouncement(`Score ${newScore} of ${WIN_SCORE}.`);
        }
        return newScore;
      });
    } else {
      newSnake.pop();
    }

    snakeRef.current = newSnake;
    drawCanvas();
  }, [drawCanvas, stopLoop]);

  const startGame = useCallback(() => {
    stopLoop();
    setGameStarted(true);
    setIsPaused(false);
    setGameOver(false);
    setCongratsVisible(false);
    setAnnouncement('Snake game started. Use arrow keys or WASD to move.');
    gameIntervalRef.current = setInterval(moveSnake, 65);
  }, [moveSnake, stopLoop]);

  const togglePause = useCallback(() => {
    if (!gameStarted) return;
    if (isPaused) {
      setIsPaused(false);
      setAnnouncement('Game resumed.');
      gameIntervalRef.current = setInterval(moveSnake, 65);
    } else {
      stopLoop();
      setIsPaused(true);
      setAnnouncement('Game paused.');
    }
  }, [gameStarted, isPaused, moveSnake, stopLoop]);

  const resetGame = useCallback(() => {
    stopLoop();
    setGameStarted(false);
    setIsPaused(false);
    setGameOver(false);
    setCongratsVisible(false);
    setScore(0);
    snakeRef.current = INITIAL_SNAKE.map(p => ({ ...p }));
    foodRef.current = { ...INITIAL_FOOD };
    directionRef.current = 'up';
    turnQueueRef.current = [];
    drawCanvas();
    setAnnouncement('Game reset.');
  }, [drawCanvas, stopLoop]);

  const queueTurn = useCallback((next: Direction) => {
    const queue = turnQueueRef.current;
    const last = queue[queue.length - 1] ?? directionRef.current;
    if (next === last || next === OPPOSITE[last] || queue.length >= MAX_QUEUED_TURNS) return;
    queue.push(next);
  }, []);
  const goUp = useCallback(() => queueTurn('up'), [queueTurn]);
  const goDown = useCallback(() => queueTurn('down'), [queueTurn]);
  const goLeft = useCallback(() => queueTurn('left'), [queueTurn]);
  const goRight = useCallback(() => queueTurn('right'), [queueTurn]);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }

      if (gameStarted && !isPaused) {
        switch (e.key) {
          case 'ArrowUp':
          case 'w':
          case 'W':
            e.preventDefault();
            goUp();
            return;
          case 'ArrowDown':
          case 's':
          case 'S':
            e.preventDefault();
            goDown();
            return;
          case 'ArrowLeft':
          case 'a':
          case 'A':
            e.preventDefault();
            goLeft();
            return;
          case 'ArrowRight':
          case 'd':
          case 'D':
            e.preventDefault();
            goRight();
            return;
        }
      }

      if ((e.key === 'p' || e.key === 'P') && gameStarted) {
        e.preventDefault();
        togglePause();
        return;
      }

      if (e.code === 'Space' && tag !== 'A' && tag !== 'BUTTON') {
        e.preventDefault();
        if (gameOver || congratsVisible) {
          resetGame();
          startGame();
        } else if (gameStarted) {
          togglePause();
        } else {
          startGame();
        }
      }
    };

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [gameStarted, isPaused, gameOver, congratsVisible, goUp, goDown, goLeft, goRight, resetGame, startGame, togglePause]);

  useEffect(() => {
    drawCanvas();
    return () => stopLoop();
  }, [drawCanvas, stopLoop]);

  return (
    <div id="console" className="lg:gap-4 gap-3">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <Image width={16} height={16} src="icons/console/bolt-up-left.svg" alt="" aria-hidden="true" className="absolute top-2 left-2 opacity-70" />
      <Image width={16} height={16} src="icons/console/bolt-up-right.svg" alt="" aria-hidden="true" className="absolute top-2 right-2 opacity-70" />
      <Image width={16} height={16} src="icons/console/bolt-down-left.svg" alt="" aria-hidden="true" className="absolute bottom-2 left-2 opacity-70" />
      <Image width={16} height={18} src="icons/console/bolt-down-right.svg" alt="" aria-hidden="true" className="absolute bottom-2 right-2 opacity-70" />

      <div id="game-screen" className="relative shrink-0 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={GRID_COLS * CELL_SIZE}
          height={GRID_ROWS * CELL_SIZE}
          aria-label="Snake game board"
          className="block w-full h-full"
        />

        {!gameStarted && !gameOver && !congratsVisible && (
          <button
            type="button"
            id="start-button"
            onClick={startGame}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-white"
          >
            start-game
          </button>
        )}

        {isPaused && (
          <div className="absolute inset-0 bg-[#011627]/80 flex flex-col items-center justify-center gap-3 p-4 text-center">
            <span className="text-accent-orange text-sm font-medium">PAUSED</span>
            <button
              type="button"
              onClick={togglePause}
              className="bg-accent-orange text-black px-3 py-1.5 rounded-md text-xs font-medium hover:bg-hovered-accent-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-white"
            >
              resume
            </button>
          </div>
        )}

        {gameOver && (
          <div id="game-over" className="w-full py-3 px-2 flex flex-col items-center gap-2">
            <span className="text-accent-green text-base tracking-wider">GAME OVER!</span>
            <button
              type="button"
              onClick={() => {
                resetGame();
                startGame();
              }}
              className="text-[#9bb3cb] hover:text-secondary-white text-xs underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange rounded-sm px-2 py-1"
            >
              start-again
            </button>
          </div>
        )}

        {congratsVisible && (
          <div id="congrats" className="w-full py-3 px-2 flex flex-col items-center gap-2">
            <span className="text-accent-green text-base tracking-wider">WELL DONE!</span>
            <button
              type="button"
              onClick={() => {
                resetGame();
                startGame();
              }}
              className="text-[#9bb3cb] hover:text-secondary-white text-xs underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange rounded-sm px-2 py-1"
            >
              play-again
            </button>
          </div>
        )}
      </div>

      <div id="console-menu" className="hidden md:flex flex-col justify-between flex-1 min-w-0">
        <div className="flex flex-col gap-3">
          <div className="bg-[#011423]/50 border border-line/60 text-white py-2 px-3 rounded-md text-xs space-y-1">
            <p className="text-[#9bb3cb]">{"// use keyboard"}</p>
            <p className="text-[#9bb3cb]">{"// arrows or WASD to play"}</p>
            <div className="hidden lg:flex flex-col items-center justify-center pt-2">
              <div id="buttons" className="w-full flex flex-col items-center gap-1">
                <button
                  type="button"
                  aria-label="Move up"
                  className="console-button button-up"
                  onClick={goUp}
                >
                  <Image width={12} height={12} src="icons/console/arrow-button.svg" alt="" aria-hidden="true" />
                </button>

                <div className="grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    aria-label="Move left"
                    className="console-button button-left"
                    onClick={goLeft}
                  >
                    <Image width={12} height={12} src="icons/console/arrow-button.svg" alt="" aria-hidden="true" className="-rotate-90" />
                  </button>

                  <button
                    type="button"
                    aria-label="Move down"
                    className="console-button button-down"
                    onClick={goDown}
                  >
                    <Image width={12} height={12} src="icons/console/arrow-button.svg" alt="" aria-hidden="true" className="rotate-180" />
                  </button>

                  <button
                    type="button"
                    aria-label="Move right"
                    className="console-button button-right"
                    onClick={goRight}
                  >
                    <Image width={12} height={12} src="icons/console/arrow-button.svg" alt="" aria-hidden="true" className="rotate-90" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="px-1 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#9bb3cb]">
              <span>{"// food eaten"}</span>
              <span className="tabular-nums text-accent-green">{score}/{WIN_SCORE}</span>
            </div>
            <div className="grid grid-cols-5 gap-2 w-fit" aria-label={`Score ${score} of ${WIN_SCORE}`}>
              {Array.from({ length: WIN_SCORE }).map((_, i) => {
                const eaten = i < score;
                return (
                  <span
                    key={i}
                    className={`food w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                      eaten
                        ? 'bg-accent-green shadow-[0_0_8px_#43d9ad]'
                        : 'bg-accent-green/25'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          {gameStarted ? (
            <button
              type="button"
              onClick={togglePause}
              className="text-xs text-[#9bb3cb] hover:text-secondary-white border border-line hover:border-secondary rounded-md px-2.5 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange"
            >
              {isPaused ? 'resume' : 'pause'}
            </button>
          ) : (
            <span />
          )}
          <Link
            href="/projects"
            id="skip-btn"
            className="text-xs text-secondary-white hover:bg-secondary-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange"
          >
            skip
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;