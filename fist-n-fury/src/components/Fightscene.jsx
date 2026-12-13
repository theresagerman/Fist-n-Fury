import React, { useEffect, useRef, useState } from "react"; // NEW: useState
import { useLocation, useNavigate } from "react-router-dom"; // NEW: useNavigate
import "./Fightscene.css";

import theoHurt from "../assets/sprites/theo/hurt_theo.png";
import theoKick from "../assets/sprites/theo/kick_theo.png";
import theoPunch from "../assets/sprites/theo/punch_theo.png";
import theoWalk from "../assets/sprites/theo/walking_theo.png";
import gioHurt from "../assets/sprites/gio/hurt_gio.png";
import gioKick from "../assets/sprites/gio/kick_gio.png";
import gioIdle from "../assets/sprites/gio/idle_gio.png";
import gioPunch from "../assets/sprites/gio/punch_gio.png";
import gioWalk from "../assets/sprites/gio/walk_gio.png";
import ivhanHurt from "../assets/sprites/ivhan/ivhan_hurt.png";
import ivhanIdle from "../assets/sprites/ivhan/ivhan_ideal.png";
import ivhanKick from "../assets/sprites/ivhan/ivhan_kick.png";
import ivhanPunch from "../assets/sprites/ivhan/ivhan_punch.png";
import ivhanWalk from "../assets/sprites/ivhan/ivhan_walk.png";
import theresaHurt from "../assets/sprites/theresa/hurt_theresa.png";
import theresaIdle from "../assets/sprites/theresa/idle_theresa.png";
import theresaKick from "../assets/sprites/theresa/kick_sprite_sheet_5_frames.png";
import theresaPunch from "../assets/sprites/theresa/theresa_punch.png";
import theresaWalk from "../assets/sprites/theresa/theresa_walk.png";

const API = "http://localhost:5000"; // NEW

const theresaVisibleHeight = 240;
const theresaSpriteSheets = {
  idle: { src: theresaIdle, frames: 5, frameWidth: 1774 / 5, frameHeight: 887, columns: 5, rows: 1, scale: 0.37, bottom: -39, offsetX: 0 },
  run: { src: theresaWalk, frames: 8, frameWidth: 1624 / 4, frameHeight: 1024 / 2, columns: 4, rows: 2, scale: theresaVisibleHeight / 474, bottom: -16, offsetX: 0 },
  attack: { src: theresaPunch, frames: 4, frameWidth: 1774 / 4, frameHeight: 887, columns: 4, rows: 1, framePositions: [0, 1774 / 4, 1774 / 2, (1774 * 3) / 4], frameWidths: [1774 / 4, 1774 / 4, 480, 1774 / 4], sheetWidth: 1774, sheetHeight: 887, scale: theresaVisibleHeight / 519, bottom: -84, offsetX: 8 },
  attack2: { src: theresaKick, frames: 5, frameWidth: 2220 / 5, frameHeight: 444, columns: 5, rows: 1, scale: theresaVisibleHeight / 422, bottom: -16, offsetX: 8 },
  hit: { src: theresaHurt, frames: 8, frameWidth: 1774 / 4, frameHeight: 887 / 2, columns: 4, rows: 2, scale: 0.52, bottom: -10, offsetX: 0 },
  jumpUp: { src: theresaWalk, frames: 1, frameWidth: 1624 / 4, frameHeight: 1024 / 2, columns: 4, rows: 2, scale: 0.52, bottom: -10, offsetX: 0 },
  jumpDown: { src: theresaWalk, frames: 1, frameWidth: 1624 / 4, frameHeight: 1024 / 2, columns: 4, rows: 2, scale: 0.52, bottom: -10, offsetX: 0 },
};


const theoWalkSheet = {
  src: theoWalk,
  frames: 8,
  frameWidth: 150,
  frameHeight: 200,
  columns: 4,
  rows: 2,
  scale: 0.9,
  bottom: -10,
  offsetX: 0,
};

const theoSpriteSheets = {
  idle: theoWalkSheet,
  run: theoWalkSheet,
  attack: { src: theoPunch, frames: 5, frameWidth: 120, frameHeight: 123, columns: 5, rows: 1, sheetWidth: 600, sheetHeight: 123, scale: 1.2, bottom: -10, offsetX: 8 },
  attack2: { src: theoKick, frames: 5, frameWidth: 2098 / 5, frameHeight: 749, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 8 },
  hit: { src: theoHurt, frames: 3, frameWidth: 1380 / 3, frameHeight: 500, columns: 3, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
  jumpUp: theoWalkSheet,
  jumpDown: theoWalkSheet,
};

const gioSpriteSheets = {
  idle: { src: gioIdle, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
  run: { src: gioWalk, frames: 8, frameWidth: 1344 / 4, frameHeight: 756 / 2, columns: 4, rows: 2, scale: 0.38, bottom: -10, offsetX: 0 },
  attack: { src: gioPunch, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 8 },
  attack2: { src: gioKick, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 8 },
  hit: { src: gioHurt, frames: 4, frameWidth: 1344 / 4, frameHeight: 756, columns: 4, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
  jumpUp: { src: gioIdle, frames: 1, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
  jumpDown: { src: gioIdle, frames: 1, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
};

const ivhanSpriteSheets = {
  idle: { src: ivhanIdle, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
  run: { src: ivhanWalk, frames: 8, frameWidth: 1344 / 4, frameHeight: 756 / 2, columns: 4, rows: 2, scale: 0.38, bottom: -10, offsetX: 0 },
  attack: { src: ivhanPunch, frames: 3, frameWidth: 1211 / 3, frameHeight: 832, columns: 3, rows: 1, scale: 0.38, bottom: -10, offsetX: 8 },
  attack2: { src: ivhanKick, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 8 },
  hit: { src: ivhanHurt, frames: 3, frameWidth: 1344 / 3, frameHeight: 756, columns: 3, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
  jumpUp: { src: ivhanIdle, frames: 1, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
  jumpDown: { src: ivhanIdle, frames: 1, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
};

const FIGHTER_CONFIGS = {
  baira: { sheets: gioSpriteSheets, walkFrameDelay: 0.12, idleFrameDelay: 0.22, hitFrameDelay: 0.14 },
  theresa: { sheets: theresaSpriteSheets, walkFrameDelay: 0.08, idleFrameDelay: 0.22, attackFrameDelay: 0.18, hitFrameDelay: 0.18 },
  theo: { sheets: theoSpriteSheets, walkFrameDelay: 0.12, hitFrameDelay: 0.14 },
  geo: { sheets: gioSpriteSheets, walkFrameDelay: 0.12, idleFrameDelay: 0.22, hitFrameDelay: 0.14 },
  ivhan: { sheets: ivhanSpriteSheets, walkFrameDelay: 0.12, hitFrameDelay: 0.14 },
};

const startingHP = 100;
const gravity = 1400;
const jumpStrength = 650;
const moveSpeed = 140;
const walkFrameDelay = 0.0466667;
const attackFrameDelay = 0.1;
const hitFrameDelay = 0.1;
const attackBoxDelay = 0.2;
const attackBoxDuration = 0.12;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function normalizeFighterId(value) {
  const fighterId = value?.trim().toLowerCase();
  return fighterId === "gio" ? "geo" : fighterId;
}

export default function Fightscene() {
  const arenaRef = useRef(null);
  const { state } = useLocation();
  const navigate = useNavigate(); // NEW

  // NEW: the picks saved in the database (from Character Select)
  const [setup, setSetup] = useState(null);
  // NEW: who won (null while the fight is still going)
  const [winner, setWinner] = useState(null);
  // NEW: makes sure the result is saved only once
  const savedRef = useRef(false);

  // NEW: apply the fight page layout only while this page is open
useEffect(() => {
  document.body.classList.add("fight-body");
  return () => document.body.classList.remove("fight-body");
}, []);

  // NEW: read P1 and P2 from the database
  useEffect(() => {
    if (!state?.setupId) return;
    fetch(`${API}/api/match-setup/${state.setupId}`)
      .then((r) => r.json())
      .then(setSetup)
      .catch(console.error);
  }, [state?.setupId]);

  const p1Name = state?.p1?.name || setup?.player1_character || "Player 1";
  const p2Name = state?.p2?.name || setup?.player2_character || "Player 2";
  const p1Id = normalizeFighterId(state?.p1?.id || setup?.player1_character) || "theresa";
  const p2Id = normalizeFighterId(state?.p2?.id || setup?.player2_character) || "theo";

  // NEW: save the finished game (this feeds the leaderboard)
  function saveResult(winnerSlot) {
    if (savedRef.current) return;
    savedRef.current = true;

    const players = JSON.parse(localStorage.getItem("players") || "null");
    if (!players?.p1?.id || !players?.p2?.id) return;

    fetch(`${API}/api/matches`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        player1_id: players.p1.id,
        player2_id: players.p2.id,
        player1_character: p1Name,
        player2_character: p2Name,
        winner_id: winnerSlot === 1 ? players.p1.id : players.p2.id,
      }),
    }).catch(console.error);
  }

  useEffect(() => {
    const arena = arenaRef.current;
    const platform = arena.querySelector(".platform");
    const groundY = platform.offsetHeight + parseFloat(getComputedStyle(platform).bottom);
    const keys = new Set();
    let lastTime = 0;
    let animationFrameId;
    let gameOver = false; // NEW

    const p1Config = FIGHTER_CONFIGS[p1Id] || FIGHTER_CONFIGS.theresa;
    const p2Config = FIGHTER_CONFIGS[p2Id] || FIGHTER_CONFIGS.theo;

    const players = [
      {
        el: arena.querySelector("#moving-character"),
        marker: arena.querySelector("#player-one-marker"),
        hpLabel: arena.querySelector("#player-one-hp .health-label"),
        hpBar: arena.querySelector("#player-one-hp .health-bar"),
        attackBox: arena.querySelector("#moving-character .attack-box"),
        name: p1Name,
        sheets: p1Config.sheets,
        controls: { left: "a", right: "d", jump: "w", attack: "e", attack2: "q" },
        walkFrameDelay: p1Config.walkFrameDelay,
        idleFrameDelay: p1Config.idleFrameDelay,
        attackFrameDelay: p1Config.attackFrameDelay,
        hitFrameDelay: p1Config.hitFrameDelay,
        walkFrameDirection: 1,
        hp: startingHP,
        x: 48,
        bottom: groundY,
        vy: 0,
        facing: 1,
        walkFrame: 0,
        walkTimer: 0,
        idleFrame: 0,
        idleTimer: 0,
        attacking: false,
        beingHit: false,
        hitFrame: 0,
        hitTimer: 0,
        attackHit: false,
        attackElapsed: 0,
        attackAnimation: "attack",
        attackFrame: 0,
        attackTimer: 0,
        anim: null,
      },
      {
        el: arena.querySelector("#arrow-character"),
        marker: arena.querySelector("#player-two-marker"),
        hpLabel: arena.querySelector("#player-two-hp .health-label"),
        hpBar: arena.querySelector("#player-two-hp .health-bar"),
        attackBox: arena.querySelector("#arrow-character .attack-box"),
        name: p2Name,
        sheets: p2Config.sheets,
        controls: { left: "arrowleft", right: "arrowright", jump: "arrowup", attack: "enter" },
        walkFrameDelay: p2Config.walkFrameDelay,
        idleFrameDelay: p2Config.idleFrameDelay,
        attackFrameDelay: p2Config.attackFrameDelay,
        hitFrameDelay: p2Config.hitFrameDelay,
        walkFrameDirection: 1,
        hp: startingHP,
        x: arena.querySelector("#arrow-character").offsetLeft,
        bottom: groundY,
        vy: 0,
        facing: -1,
        walkFrame: 0,
        walkTimer: 0,
        idleFrame: 0,
        idleTimer: 0,
        attacking: false,
        beingHit: false,
        hitFrame: 0,
        hitTimer: 0,
        attackHit: false,
        attackElapsed: 0,
        attackAnimation: "attack",
        attackFrame: 0,
        attackTimer: 0,
        anim: null,
      },
    ];

    function fitArenaToViewport() {
      const scale = Math.min(1, window.innerWidth / arena.offsetWidth, window.innerHeight / arena.offsetHeight);
      arena.style.transform = `scale(${scale})`;
    }

    function setSprite(player, animation, frame = 0) {
      const sprite = player.el.querySelector(".character__sprite");
      const sheet = player.sheets[animation];
      const frameWidth = sheet.frameWidths?.[frame] || sheet.frameWidth;

      if (player.anim !== animation) {
        sprite.style.backgroundImage = `url("${sheet.src}")`;
        sprite.style.height = `${sheet.frameHeight * sheet.scale}px`;
        sprite.style.bottom = `${sheet.bottom !== undefined ? sheet.bottom : -6}px`;
        const columns = sheet.columns || sheet.frames;
        const rows = sheet.rows || 1;
        const sheetWidth = sheet.sheetWidth || columns * sheet.frameWidth;
        const sheetHeight = sheet.sheetHeight || rows * sheet.frameHeight;
        sprite.style.backgroundSize = `${sheetWidth * sheet.scale}px ${sheetHeight * sheet.scale}px`;
        player.anim = animation;
      }

      sprite.style.width = `${frameWidth * sheet.scale}px`;
      sprite.style.left = `calc(50% - ${(frameWidth * sheet.scale) / 2}px + ${sheet.offsetX || 0}px)`;
      const columns = sheet.columns || sheet.frames;
      const frameColumn = frame % columns;
      const frameRow = sheet.frameRows ? sheet.frameRows[frame] || 0 : Math.floor(frame / columns);
      const frameX = sheet.framePositions
        ? (sheet.framePositions[frame] ?? frameColumn * sheet.frameWidth)
        : frameColumn * sheet.frameWidth;
      sprite.style.backgroundPosition = `-${frameX * sheet.scale}px -${frameRow * sheet.frameHeight * sheet.scale}px`;
    }

    function positionPlayerMarker(player) {
      player.marker.style.left = `${player.x + (player.el.offsetWidth - player.marker.offsetWidth) / 2}px`;
    }

    function updateHealthDisplay(player, index) {
      player.hpLabel.textContent = `${player.name} (P${index + 1}) HP: ${player.hp}`;
      player.hpBar.setAttribute("aria-valuenow", player.hp);
      player.hpBar.querySelector(".health-bar__fill").style.width = `${player.hp}%`;
    }

    function facePlayer(player, direction) {
      player.facing = direction;
      player.el.querySelector(".character__sprite").style.transform = direction < 0 ? "scaleX(-1)" : "scaleX(1)";
      player.el.classList.toggle("is-facing-left", direction < 0);
    }

    function getMoveDirection(player) {
      return Number(keys.has(player.controls.right)) - Number(keys.has(player.controls.left));
    }

    function movePlayer(player, direction, distance) {
      const maxX = Math.max(0, arena.clientWidth - player.el.offsetWidth);
      player.x = clamp(player.x + direction * distance, 0, maxX);
      player.el.style.left = `${player.x}px`;
      positionPlayerMarker(player);
    }

    function takeHit(player) {
      player.attacking = false;
      player.attackBox.style.display = "none";
      player.attackFrame = 0;
      player.attackTimer = 0;
      player.beingHit = true;
      player.hitFrame = 0;
      player.hitTimer = 0;
      setSprite(player, "hit", 0);
    }

    function updateHitAnimation(player, dt) {
      if (!player.beingHit) return;

      player.hitTimer += dt;
      const frameDelay = player.hitFrameDelay || hitFrameDelay;
      if (player.hitTimer < frameDelay) return;
      player.hitTimer -= frameDelay;

      if (player.hitFrame < player.sheets.hit.frames - 1) {
        player.hitFrame += 1;
        setSprite(player, "hit", player.hitFrame);
      } else {
        player.beingHit = false;
      }
    }

    function animateIdleOrRun(player, dt) {
      if (player.attacking || player.beingHit) return;

      const direction = getMoveDirection(player);
      if (direction !== 0) {
        facePlayer(player, direction);
        player.idleFrame = 0;
        player.idleTimer = 0;
        player.walkTimer += dt;

        if (player.walkTimer >= (player.walkFrameDelay || walkFrameDelay)) {
          player.walkTimer = 0;
          player.walkFrame =
            (player.walkFrame + player.walkFrameDirection + player.sheets.run.frames) %
            player.sheets.run.frames;
          setSprite(player, "run", player.walkFrame);
        }
        return;
      }

      player.walkFrame = 0;
      player.walkTimer = 0;
      player.idleTimer += dt;
      const idleFrameDelay = player.idleFrameDelay || 0.16;
      if (player.idleTimer >= idleFrameDelay) {
        const framesToAdvance = Math.floor(player.idleTimer / idleFrameDelay);
        player.idleTimer %= idleFrameDelay;
        player.idleFrame =
          (player.idleFrame + framesToAdvance) % player.sheets.idle.frames;
      }
      setSprite(player, "idle", player.idleFrame);
    }

    function attack(player, animation = "attack") {
      if (player.attacking || player.beingHit) return;

      player.attacking = true;
      player.attackHit = false;
      player.attackElapsed = 0;
      player.attackAnimation = animation;
      player.attackFrame = 0;
      player.attackTimer = 0;
      player.attackBox.style.display = "none";
      setSprite(player, animation, 0);
    }

    function jump(player) {
      if (player.bottom > groundY || player.beingHit) return;
      player.vy = jumpStrength;
      setSprite(player, "jumpUp", 0);
    }

    function updateAnimation(player, dt) {
      if (player.attacking || player.beingHit) return;

      if (player.bottom > groundY) {
        setSprite(player, player.vy >= 0 ? "jumpUp" : "jumpDown", 0);
        return;
      }

      animateIdleOrRun(player, dt);
    }

    // NEW: stop the fight, show the winner and save the result
    function endGame(winnerIndex) {
      gameOver = true;
      keys.clear();
      players.forEach((p) => {
        p.attackBox.style.display = "none";
      });
      const winnerSlot = winnerIndex + 1; // 1 or 2
      setWinner({ slot: winnerSlot, name: players[winnerIndex].name });
      saveResult(winnerSlot);
    }

    players.forEach((player, index) => {
      player.el.style.bottom = `${player.bottom}px`;
      positionPlayerMarker(player);
      facePlayer(player, player.facing);
      updateHealthDisplay(player, index);
      setSprite(player, "idle", 0);
    });

    fitArenaToViewport();

    function onKeyDown(event) {
      if (gameOver) return; // NEW
      const key = event.key.toLowerCase();
      const player = players.find((candidate) => Object.values(candidate.controls).includes(key));
      if (!player) return;
      event.preventDefault();
      if (keys.has(key)) return;
      keys.add(key);

      if (key === player.controls.jump) jump(player);
      else if (key === player.controls.attack2) attack(player, "attack2");
      else if (key === player.controls.attack) attack(player);
      else if (!player.attacking && !player.beingHit) facePlayer(player, key === player.controls.left ? -1 : 1);
    }

    function onKeyUp(event) {
      keys.delete(event.key.toLowerCase());
    }

    function onBlur() {
      keys.clear();
    }

    function update(time) {
      const dt = Math.min((time - lastTime) / 1000 || 0.016, 0.03);
      lastTime = time;

      for (const player of players) {
        updateHitAnimation(player, dt);
        const direction = getMoveDirection(player);

        if (direction !== 0 && !player.attacking && !player.beingHit) {
          movePlayer(player, direction, moveSpeed * dt);
        }

        if (player.attacking) {
          player.attackElapsed += dt;
          const boxVisible = player.attackElapsed >= attackBoxDelay;
          player.attackBox.style.display = boxVisible ? "block" : "none";

          if (boxVisible && !player.attackHit) {
            const target = players.find((other) => other !== player);
            const attackBox = player.attackBox.getBoundingClientRect();
            const targetBox = target.el.getBoundingClientRect();
            const hit =
              attackBox.left < targetBox.right &&
              attackBox.right > targetBox.left &&
              attackBox.top < targetBox.bottom &&
              attackBox.bottom > targetBox.top;

            if (hit) {
              const damage = Math.floor(Math.random() * 6) + 5;
              target.hp = Math.max(0, target.hp - damage);
              updateHealthDisplay(target, players.indexOf(target));
              takeHit(target);
              player.attackHit = true;

              // NEW: HP reached 0 -> the attacker wins
              if (target.hp === 0) {
                endGame(players.indexOf(player));
                return; // stop the loop
              }
            }
          }

          const attackFrames = player.sheets[player.attackAnimation].frames;
          if (player.attackFrame < attackFrames) {
            player.attackTimer += dt;
            const frameDelay = player.attackFrameDelay || attackFrameDelay;
            if (player.attackTimer >= frameDelay) {
              player.attackTimer -= frameDelay;
              player.attackFrame += 1;
              if (player.attackFrame < attackFrames) {
                setSprite(player, player.attackAnimation, player.attackFrame);
              }
            }
          }

          if (
            player.attackFrame >= attackFrames &&
            player.attackElapsed >= attackBoxDelay + attackBoxDuration
          ) {
            player.attacking = false;
            player.attackFrame = 0;
            player.attackBox.style.display = "none";
          }
        }

        if (player.bottom > groundY || player.vy !== 0) {
          player.bottom += player.vy * dt;
          player.vy -= gravity * dt;

          if (player.bottom <= groundY && player.vy <= 0) {
            player.bottom = groundY;
            player.vy = 0;
          }

          player.el.style.bottom = `${player.bottom}px`;
        }

        if (!player.attacking && !player.beingHit) {
          updateAnimation(player, dt);
        }
      }

      animationFrameId = requestAnimationFrame(update);
    }

    function onResize() {
      fitArenaToViewport();
      for (const player of players) {
        const maxX = Math.max(0, arena.clientWidth - player.el.offsetWidth);
        player.x = clamp(player.x, 0, maxX);
        player.el.style.left = `${player.x}px`;
        positionPlayerMarker(player);
        player.bottom = Math.min(player.bottom, groundY);
        player.el.style.bottom = `${player.bottom}px`;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    window.addEventListener("resize", onResize);
    animationFrameId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("resize", onResize);
      keys.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p1Id, p2Id, p1Name, p2Name]);

  return (
    <main className="arena" id="arena" ref={arenaRef} tabIndex={0}>
      <div className="health-display health-display--left" id="player-one-hp">
        <div className="health-label">{p1Name} (P1) HP: 100</div>
        <div className="health-bar" role="progressbar" aria-label="Player 1 health" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
          <div className="health-bar__fill" />
        </div>
      </div>
      <div className="health-display health-display--right" id="player-two-hp">
        <div className="health-label">{p2Name} (P2) HP: 100</div>
        <div className="health-bar" role="progressbar" aria-label="Player 2 health" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
          <div className="health-bar__fill" />
        </div>
      </div>
      <div className="character" id="moving-character" role="img" aria-label={`${p1Name} character`}>
        <div className="character__sprite" />
        <div className="attack-box" aria-hidden="true" />
      </div>
      <div className="character character--second" id="arrow-character" role="img" aria-label={`${p2Name} character`}>
        <div className="character__sprite" />
        <div className="attack-box" aria-hidden="true" />
      </div>
      <div className="player-marker player-marker--one" id="player-one-marker" aria-hidden="true" />
      <div className="player-marker player-marker--two" id="player-two-marker" aria-hidden="true" />
      <div className="platform" />

      {/* NEW: winner screen */}
      {winner && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            color: "#fff",
            zIndex: 10,
          }}
        >
          <h1>{winner.name} (P{winner.slot}) WINS!</h1>
          <button type="button" onClick={() => navigate("/character-select")}>
            Play Again
          </button>
          <button type="button" onClick={() => navigate("/home")}>
            Home
          </button>
        </div>
      )}
    </main>
  );
}