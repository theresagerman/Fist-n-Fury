import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useGame, bgm } from "../pages/GameContext";
import "./Fightscene.css";

import theoIdle from "../assets/sprites/theo/Idle_theo.png";
import theoHurt from "../assets/sprites/theo/hurt_theo.png";
import theoKick from "../assets/sprites/theo/kick_theo.png";
import theoPunch from "../assets/sprites/theo/punch_theo.png";
import theoWalk from "../assets/sprites/theo/walking_theo.png";
import theoBlock from "../assets/sprites/theo/block-theo.png";
import gioHurt from "../assets/sprites/gio/hurt_gio.png";
import gioKick from "../assets/sprites/gio/kick_gio.png";
import gioIdle from "../assets/sprites/gio/idle_gio.png";
import gioPunch from "../assets/sprites/gio/punch_gio.png";
import gioWalk from "../assets/sprites/gio/walk_gio.png";
import gioBlock from "../assets/sprites/gio/block-gio.png";
import femaleHurtSound from "../assets/sound/female-hurt.mp3";
import hurtSound1 from "../assets/sound/hurt-1.mp3";
import hurtSound2 from "../assets/sound/hurt-2.mp3";
import hurtSound3 from "../assets/sound/hurt-3.mp3";
import hurtSound4 from "../assets/sound/hurt-4.mp3";
import hurtSound5 from "../assets/sound/hurt-5.mp3";
import ivhanHurt from "../assets/sprites/ivhan/ivhan_hurt.png";
import ivhanIdle from "../assets/sprites/ivhan/ivhan_ideal.png";
import ivhanKick from "../assets/sprites/ivhan/ivhan_kick.png";
import ivhanPunch from "../assets/sprites/ivhan/ivhan_punch.png";
import ivhanWalk from "../assets/sprites/ivhan/ivhan_walk.png";
import bairaBlock from "../assets/sprites/ivhan/block-baira.png";
import theresaHurt from "../assets/sprites/theresa/hurt_theresa.png";
import theresaIdle from "../assets/sprites/theresa/idle_theresa.png";
import theresaKick from "../assets/sprites/theresa/kick_sprite_sheet_5_frames.png";
import theresaPunch from "../assets/sprites/theresa/theresa_punch.png";
import theresaWalk from "../assets/sprites/theresa/theresa_walk.png";
import theresaBlock from "../assets/sprites/theresa/block-theresa.png";

function Fight() {
  const { setInFight } = useGame();
useEffect(() => {
  console.log("FIGHT MOUNTED");
  bgm.pause();          
  setInFight(true);
  return () => setInFight(false);
}, [setInFight]); 
}


const API = "http://localhost:5000";

const theresaVisibleHeight = 240;
const fighterSizeMultiplier = 1.5;
const fighterSpriteHeight = theresaVisibleHeight * 1.875 * fighterSizeMultiplier;
const attackBoxScale = 0.75 * fighterSizeMultiplier;
const theresaSpriteSheets = {
  idle: { src: theresaIdle, frames: 5, frameWidth: 1774 / 5, frameHeight: 887, columns: 5, rows: 1, scale: 0.37, bottom: -39, offsetX: 0 },
  run: { src: theresaWalk, frames: 8, frameWidth: 1624 / 4, frameHeight: 1024 / 2, columns: 4, rows: 2, scale: theresaVisibleHeight / 474, bottom: -16, offsetX: 0 },
  attack: { src: theresaPunch, frames: 4, frameWidth: 1774 / 4, frameHeight: 887, columns: 4, rows: 1, framePositions: [8, 432, 880, 1380], frameWidths: [423, 448, 500, 394], sheetWidth: 1774, sheetHeight: 887, scale: theresaVisibleHeight / 519, bottom: -84, offsetX: 8 },
  attack2: { src: theresaKick, frames: 5, frameWidth: 2220 / 5, frameHeight: 444, columns: 5, rows: 1, scale: (theresaVisibleHeight / 422) * 0.95, bottom: -16, offsetX: 8 },
  block: { src: theresaBlock, frames: 1, frameWidth: 1066, frameWidths: [1066], frameHeight: 1472, columns: 1, rows: 1, framePositions: [154], sheetWidth: 1408, sheetHeight: 1472, scale: 0.175, bottom: -24, offsetX: 0 },
  hit: { src: theresaHurt, frames: 4, frameWidth: 1774 / 4, frameHeight: 887, columns: 4, rows: 1, scale: 0.356, bottom: -20, offsetX: 0 },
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

const theoIdleSheet = {
  src: theoIdle,
  frames: 5,
  frameWidth: 1536 / 5,
  frameHeight: 1024,
  columns: 5,
  rows: 1,
  scale: 0.34,
  bottom: -85,
  offsetX: 0,
};

const theoBlockSheet = {
  src: theoBlock,
  frames: 1,
  frameWidth: 1233,
  frameHeight: 1276,
  columns: 1,
  rows: 1,
  scale: 0.134,
  bottom: -9,
  offsetX: 0,
};

const theoSpriteSheets = {
  idle: theoIdleSheet,
  run: theoWalkSheet,
  attack: { src: theoPunch, frames: 5, frameWidth: 120, frameHeight: 123, columns: 5, rows: 1, sheetWidth: 600, sheetHeight: 123, scale: 1.46, bottom: -10, offsetX: 8 },
  attack2: { src: theoKick, frames: 5, frameWidth: 2098 / 5, frameHeight: 749, columns: 5, rows: 1, scale: 0.38, bottom: -58, offsetX: 8 },
  block: theoBlockSheet,
  hit: { src: theoHurt, frames: 3, frameWidth: 1380 / 3, frameHeight: 500, columns: 3, rows: 1, scale: 0.38, bottom: -10, offsetX: 0 },
};

const gioSpriteScale = 0.38;
const gioReferenceFrameHeight = 756;
const fighterScaleBaseline = fighterSpriteHeight / (gioReferenceFrameHeight * gioSpriteScale);
const gioFullSheetBottom = -75;
const gioSpriteSheets = {
  idle: { src: gioIdle, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: gioSpriteScale, bottom: gioFullSheetBottom, offsetX: 0 },
  run: { src: gioWalk, frames: 8, frameWidth: 1344 / 4, frameHeight: 756 / 2, columns: 4, rows: 2, scale: gioSpriteScale, bottom: -10, offsetX: 0 },
  attack: { src: gioPunch, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: gioSpriteScale, bottom: -81, offsetX: 8 },
  attack2: {
    src: gioKick,
    frames: 4,
    frameWidth: 1344 / 5,
    frameWidths: [1344 / 5, 1344 / 5, 304, 1344 / 5],
    framePositions: [0, 1344 / 5, (1344 / 5) * 2, (1344 / 5) * 4],
    frameHeight: 756,
    columns: 5,
    rows: 1,
    scale: gioSpriteScale,
    bottom: gioFullSheetBottom,
    offsetX: 8,
  },
  block: { src: gioBlock, frames: 1, frameWidth: 1048, frameHeight: 1438, columns: 1, rows: 1, scale: 0.098, bottom: -6, offsetX: 0 },
  hit: { src: gioHurt, frames: 4, frameWidth: 1344 / 4, frameHeight: 756, columns: 4, rows: 1, scale: gioSpriteScale, bottom: gioFullSheetBottom, offsetX: 0 },
};

const ivhanSpriteScale = 0.38;
const ivhanSpriteSheets = {
  idle: { src: ivhanIdle, frames: 5, frameWidth: 1344 / 5, frameHeight: 756, columns: 5, rows: 1, scale: 0.38, bottom: -76, offsetX: 0 },
  run: { src: ivhanWalk, frames: 8, frameWidth: 1344 / 4, frameHeight: 756 / 2, columns: 4, rows: 2, scale: 0.38, sizeMultiplier: 0.976, bottom: -8, offsetX: 0 },
  attack: { src: ivhanPunch, frames: 4, frameWidth: 1211 / 4, frameHeight: 832, columns: 4, rows: 1, framePositions: [37, 285, 562, 934], frameWidths: [224, 277, 372, 257], sheetWidth: 1211, scale: 0.38, sizeMultiplier: 0.905, bottom: -84, offsetX: 8 },
  attack2: {
    src: ivhanKick,
    frames: 5,
    frameWidth: 1344 / 5,
    frameWidths: [174, 261, 277, 174, 215],
    frameHeight: 756,
    framePositions: [60, 296, 558, 860, 1089],
    columns: 5,
    rows: 1,
    sheetWidth: 1344,
    scale: ivhanSpriteScale,
    sizeMultiplier: 1.003,
    bottom: -76,
    offsetX: 8,
  },
  hit: { src: ivhanHurt, frames: 3, frameWidth: 1344 / 3, frameWidths: [216, 230, 216], frameHeight: 756, columns: 3, rows: 1, framePositions: [291, 562, 841], sheetWidth: 1344, scale: 0.38, sizeMultiplier: 1.005, bottom: -77, offsetX: 0 },
};

const bairaBlockSheet = {
  src: bairaBlock,
  frames: 1,
  frameWidth: 920,
  frameHeight: 1362,
  columns: 1,
  rows: 1,
  scale: 0.096,
  bottom: -1,
  offsetX: 0,
};
const bairaSpriteSheets = { ...ivhanSpriteSheets, block: bairaBlockSheet };

const FIGHTER_CONFIGS = {
  baira: {
    sheets: bairaSpriteSheets,
    walkFrameDelay: 0.12,
    idleFrameDelay: 0.22,
    attack2FrameDelay: 0.12,
    hitFrameDelay: 0.14,
    spriteSizeMultiplier: 1.112,
    attackBoxes: {
      attack: { left: 162, top: -64, width: 82, height: 68 },
      attack2: { left: 148, top: 11, width: 112, height: 78 },
    },
  },
  theresa: {
    sheets: theresaSpriteSheets,
    walkFrameDelay: 0.08,
    idleFrameDelay: 0.22,
    attackFrameDelay: 0.14,
    hitFrameDelay: 0.18,
    spriteSizeMultiplier: 0.592,
    attackBoxes: {
      attack: { left: 158, top: -40, width: 86, height: 68 },
      attack2: { left: 158, top: -50, width: 128, height: 72 },
    },
  },
  theo: {
    sheets: theoSpriteSheets,
    walkFrameDelay: 0.18,
    idleFrameDelay: 0.24,
    attackFrameDelay: 0.15,
    attack2FrameDelay: 0.18,
    hitFrameDelay: 0.2,
    spriteSizeMultiplier: 0.862,
    attackBoxes: {
      attack: { left: 164, top: -19, width: 76, height: 64 },
      attack2: { left: 123, top: -44, width: 110, height: 80 },
    },
  },
  geo: {
    sheets: gioSpriteSheets,
    walkFrameDelay: 0.12,
    idleFrameDelay: 0.22,
    attack2FrameDelay: 0.16,
    hitFrameDelay: 0.14,
    attackBoxes: {
      attack: { left: 160, top: -26, width: 84, height: 70 },
      attack2: { left: 150, top: -16, width: 108, height: 76 },
    },
  },
  ivhan: {
    sheets: ivhanSpriteSheets,
    walkFrameDelay: 0.12,
    hitFrameDelay: 0.14,
    spriteSizeMultiplier: 1.112,
    attackBoxes: {
      attack: { left: 166, top: -64, width: 82, height: 68 },
      attack2: { left: 152, top: 11, width: 114, height: 78 },
    },
  },
};

const startingHP = 100;
const moveSpeed = 140;
const walkFrameDelay = 0.0466667;
const attackFrameDelay = 0.1;
const hitFrameDelay = 0.1;
const blockDuration = 0.5;
const blockCooldown = 0.5;
const hurtSounds = [femaleHurtSound, hurtSound1, hurtSound2, hurtSound3, hurtSound4, hurtSound5];

function playDamageSound() {
  const soundSource = hurtSounds[Math.floor(Math.random() * hurtSounds.length)];
  const sound = new Audio(soundSource);
  sound.volume = 0.65;
  sound.play().catch((error) => console.error("Could not play damage sound:", error));
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function normalizeFighterId(value) {
  const fighterId = value?.trim().toLowerCase();
  return fighterId === "gio" ? "geo" : fighterId;
}

function resolveFighterId(...values) {
  return values
    .map(normalizeFighterId)
    .find((fighterId) => fighterId && FIGHTER_CONFIGS[fighterId]);
}

function getFightKey(event) {
  if (event.code === "Comma") return ",";
  if (event.code === "Period") return ".";
  if (event.code === "Slash") return "/";
  return event.key.toLowerCase();
}

function getCharacterAttributes(fighterId, characters) {
  const character = characters.find(
    (entry) => normalizeFighterId(entry.name) === fighterId
  );
  if (!character) {
    throw new Error(`No database attributes found for ${fighterId}.`);
  }

  const attributes = {
    speed: Number(character.speed),
    attack: Number(character.attack),
    heavyAttack: Number(character.heavy_attack),
    health: Number(character.health),
    energy: Number(character.energy),
  };
  if (Object.values(attributes).some((value) => !Number.isFinite(value))) {
    throw new Error(`Invalid database attributes for ${fighterId}.`);
  }

  return attributes;
}

export default function Fightscene() {
  const arenaRef = useRef(null);
  const { state } = useLocation();
  const navigate = useNavigate();

  const [setup, setSetup] = useState(null);
  const [characters, setCharacters] = useState(null);
  const [characterAttributesError, setCharacterAttributesError] = useState(null);
  const [winner, setWinner] = useState(null);
  const [matchWins, setMatchWins] = useState([0, 0]);
  const [roundNumber, setRoundNumber] = useState(1);
  const matchWinsRef = useRef([0, 0]);
  const savedRef = useRef(false);

useEffect(() => {
  document.body.classList.add("fight-body");
  return () => document.body.classList.remove("fight-body");
}, []);

  useEffect(() => {
    if (!state?.setupId) return;
    fetch(`${API}/api/match-setup/${state.setupId}`)
      .then((r) => r.json())
      .then(setSetup)
      .catch(console.error);
  }, [state?.setupId]);

  useEffect(() => {
    let active = true;
    fetch(`${API}/api/characters`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load character attributes (${response.status}).`);
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("The character attributes response was invalid.");
        }
        if (active) setCharacters(data);
      })
      .catch((error) => {
        console.error("Could not load character attributes:", error);
        if (active) setCharacterAttributesError(error.message);
      });

    return () => {
      active = false;
    };
  }, []);

  const p1Name = state?.p1?.name || setup?.player1_character || "Player 1";
  const p2Name = state?.p2?.name || setup?.player2_character || "Player 2";
  const p1Id = resolveFighterId(state?.p1?.name, state?.p1?.id, setup?.player1_character) || "theresa";
  const p2Id = resolveFighterId(state?.p2?.name, state?.p2?.id, setup?.player2_character) || "theo";

  useEffect(() => {
    if (!characters || characterAttributesError) return;

    const arena = arenaRef.current;
    const platform = arena.querySelector(".platform");
    const groundY = platform.offsetHeight + parseFloat(getComputedStyle(platform).bottom);
    const p1Element = arena.querySelector("#moving-character");
    const p2Element = arena.querySelector("#arrow-character");
    p1Element.style.left = "48px";
    p2Element.style.left = "";
    const keys = new Set();
    let lastTime = 0;
    let animationFrameId;
    let gameOver = false;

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

    const p1Config = FIGHTER_CONFIGS[p1Id] || FIGHTER_CONFIGS.theresa;
    const p2Config = FIGHTER_CONFIGS[p2Id] || FIGHTER_CONFIGS.theo;
    let p1Attributes;
    let p2Attributes;
    try {
      p1Attributes = getCharacterAttributes(p1Id, characters);
      p2Attributes = getCharacterAttributes(p2Id, characters);
    } catch (error) {
      console.error("Could not resolve fighter attributes:", error);
      setCharacterAttributesError(error.message);
      return;
    }

    const p1SpeedMultiplier = 0.75 + p1Attributes.speed / 160;
    const p2SpeedMultiplier = 0.75 + p2Attributes.speed / 160;
    const p1EnergyMultiplier = 1.2 - p1Attributes.energy / 250;
    const p2EnergyMultiplier = 1.2 - p2Attributes.energy / 250;
    const p1MaxHp = Math.round(startingHP * (0.5 + p1Attributes.health / 100));
    const p2MaxHp = Math.round(startingHP * (0.5 + p2Attributes.health / 100));

    const players = [
      {
        el: p1Element,
        marker: arena.querySelector("#player-one-marker"),
        hpLabel: arena.querySelector("#player-one-hp .health-label"),
        hpBar: arena.querySelector("#player-one-hp .health-bar"),
        attackBox: arena.querySelector("#moving-character .attack-box"),
        name: p1Name,
        sheets: p1Config.sheets,
        spriteSizeMultiplier: p1Config.spriteSizeMultiplier || 1,
        attackBoxes: p1Config.attackBoxes,
        moveSpeed: moveSpeed * p1SpeedMultiplier,
        attackDamage: p1Attributes.attack / 5,
        heavyAttackDamage: p1Attributes.heavyAttack / 5,
        maxHp: p1MaxHp,
        controls: { left: "a", right: "d", attack: "e", attack2: "q", block: "r" },
        walkFrameDelay: (p1Config.walkFrameDelay || walkFrameDelay) / p1SpeedMultiplier,
        idleFrameDelay: p1Config.idleFrameDelay,
        attackFrameDelay: (p1Config.attackFrameDelay || attackFrameDelay) * p1EnergyMultiplier,
        attack2FrameDelay:
          (p1Config.attack2FrameDelay || p1Config.attackFrameDelay || attackFrameDelay) *
          p1EnergyMultiplier,
        hitFrameDelay: (p1Config.hitFrameDelay || hitFrameDelay) * p1EnergyMultiplier,
        walkFrameDirection: 1,
        hp: p1MaxHp,
        x: 48,
        bottom: groundY,
        facing: 1,
        walkFrame: 0,
        walkTimer: 0,
        idleFrame: 0,
        idleTimer: 0,
        attacking: false,
        blocking: false,
        blockTimer: 0,
        blockCooldownTimer: 0,
        beingHit: false,
        knockbackVelocity: 0,
        knockbackTimer: 0,
        hitFrame: 0,
        hitTimer: 0,
        attackHit: false,
        attackAnimation: "attack",
        attackFrame: 0,
        attackTimer: 0,
        anim: null,
      },
      {
        el: p2Element,
        marker: arena.querySelector("#player-two-marker"),
        hpLabel: arena.querySelector("#player-two-hp .health-label"),
        hpBar: arena.querySelector("#player-two-hp .health-bar"),
        attackBox: arena.querySelector("#arrow-character .attack-box"),
        name: p2Name,
        sheets: p2Config.sheets,
        spriteSizeMultiplier: p2Config.spriteSizeMultiplier || 1,
        attackBoxes: p2Config.attackBoxes,
        moveSpeed: moveSpeed * p2SpeedMultiplier,
        attackDamage: p2Attributes.attack / 5,
        heavyAttackDamage: p2Attributes.heavyAttack / 5,
        maxHp: p2MaxHp,
        controls: { left: "arrowleft", right: "arrowright", attack: ".", attack2: ",", block: "/" },
        walkFrameDelay: (p2Config.walkFrameDelay || walkFrameDelay) / p2SpeedMultiplier,
        idleFrameDelay: p2Config.idleFrameDelay,
        attackFrameDelay: (p2Config.attackFrameDelay || attackFrameDelay) * p2EnergyMultiplier,
        attack2FrameDelay:
          (p2Config.attack2FrameDelay || p2Config.attackFrameDelay || attackFrameDelay) *
          p2EnergyMultiplier,
        hitFrameDelay: (p2Config.hitFrameDelay || hitFrameDelay) * p2EnergyMultiplier,
        walkFrameDirection: 1,
        hp: p2MaxHp,
        x: arena.querySelector("#arrow-character").offsetLeft,
        bottom: groundY,
        facing: -1,
        walkFrame: 0,
        walkTimer: 0,
        idleFrame: 0,
        idleTimer: 0,
        attacking: false,
        blocking: false,
        blockTimer: 0,
        blockCooldownTimer: 0,
        beingHit: false,
        knockbackVelocity: 0,
        knockbackTimer: 0,
        hitFrame: 0,
        hitTimer: 0,
        attackHit: false,
        attackAnimation: "attack",
        attackFrame: 0,
        attackTimer: 0,
        anim: null,
      },
    ];

    const spriteSources = new Set();
    players.forEach((player) => {
      Object.values(player.sheets).forEach((sheet) => spriteSources.add(sheet.src));
    });
    spriteSources.forEach((src) => {
      const image = new Image();
      image.src = src;
    });

    function fitArenaToViewport() {
      const scale = Math.min(1, window.innerWidth / arena.offsetWidth, window.innerHeight / arena.offsetHeight);
      arena.style.transform = `scale(${scale})`;
    }

    function setSprite(player, animation, frame = 0) {
      const sprite = player.el.querySelector(".character__sprite");
      const sheet = player.sheets[animation];
      const frameWidth = sheet.frameWidths?.[frame] || sheet.frameWidth;
      const spriteScale = sheet.scale * fighterScaleBaseline * player.spriteSizeMultiplier * (sheet.sizeMultiplier || 1);
      const offsetScale = spriteScale / sheet.scale;

      if (player.anim !== animation) {
        sprite.style.backgroundImage = `url("${sheet.src}")`;
        sprite.style.height = `${sheet.frameHeight * spriteScale}px`;
        sprite.style.bottom = `${(sheet.bottom !== undefined ? sheet.bottom : -6) * offsetScale}px`;
        const columns = sheet.columns || sheet.frames;
        const rows = sheet.rows || 1;
        const sheetWidth = sheet.sheetWidth || columns * sheet.frameWidth;
        const sheetHeight = sheet.sheetHeight || rows * sheet.frameHeight;
        sprite.style.backgroundSize = `${sheetWidth * spriteScale}px ${sheetHeight * spriteScale}px`;
        player.anim = animation;
      }

      sprite.style.width = `${frameWidth * spriteScale}px`;
      const frameOffsetX = sheet.frameOffsetsX?.[frame] || 0;
      sprite.style.left = `calc(50% - ${(frameWidth * spriteScale) / 2}px + ${((sheet.offsetX || 0) + frameOffsetX) * offsetScale}px)`;
      const columns = sheet.columns || sheet.frames;
      const frameColumn = frame % columns;
      const frameRow = sheet.frameRows ? sheet.frameRows[frame] || 0 : Math.floor(frame / columns);
      const frameX = sheet.framePositions
        ? (sheet.framePositions[frame] ?? frameColumn * sheet.frameWidth)
        : frameColumn * sheet.frameWidth;
      sprite.style.backgroundPosition = `-${frameX * spriteScale}px -${frameRow * sheet.frameHeight * spriteScale}px`;
    }

    function positionPlayerMarker(player) {
      player.marker.style.left = `${player.x + (player.el.offsetWidth - player.marker.offsetWidth) / 2}px`;
    }

    function updateHealthDisplay(player, index) {
      const healthPercent = (player.hp / player.maxHp) * 100;
      player.hpLabel.textContent = `${player.name} (P${index + 1}) HP: ${player.hp}/${player.maxHp}`;
      player.hpBar.setAttribute("aria-valuenow", player.hp);
      player.hpBar.setAttribute("aria-valuemax", player.maxHp);
      player.hpBar.querySelector(".health-bar__fill").style.width = `${healthPercent}%`;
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

    function takeHit(player, attacker, attackAnimation) {
      playDamageSound();
      player.attacking = false;
      player.attackBox.style.display = "none";
      player.attackFrame = 0;
      player.attackTimer = 0;
      player.beingHit = true;
      player.hitFrame = 0;
      player.hitTimer = 0;
      const knockbackDirection = player.x >= attacker.x ? 1 : -1;
      const isKick = attackAnimation === "attack2";
      player.knockbackVelocity = knockbackDirection * (isKick ? 360 : 220);
      player.knockbackTimer = isKick ? 0.18 : 0.12;
      setSprite(player, "hit", 0);
    }

    function updateKnockback(player, dt) {
      if (player.knockbackTimer <= 0 || player.knockbackVelocity === 0) {
        player.knockbackVelocity = 0;
        player.knockbackTimer = 0;
        return;
      }

      player.knockbackTimer -= dt;
      movePlayer(
        player,
        Math.sign(player.knockbackVelocity),
        Math.abs(player.knockbackVelocity) * dt
      );
      player.knockbackVelocity *= Math.pow(0.08, dt);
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
      if (player.attacking || player.blocking || player.beingHit) return;

      const direction = getMoveDirection(player);
      if (direction !== 0) {
        player.idleFrame = 0;
        player.idleTimer = 0;
        player.walkTimer += dt;

        const frameDelay = player.walkFrameDelay || walkFrameDelay;
        if (player.walkTimer >= frameDelay) {
          const framesToAdvance = Math.floor(player.walkTimer / frameDelay);
          player.walkTimer %= frameDelay;
          player.walkFrame =
            (player.walkFrame +
              framesToAdvance * player.walkFrameDirection +
              player.sheets.run.frames) %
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
      if (player.attacking || player.blocking || player.beingHit) return;

      const box = player.attackBoxes[animation];
      const boxWidth = Math.round(box.width * attackBoxScale);
      const boxHeight = Math.round(box.height * attackBoxScale);
      const boxFront = box.left + (box.width - boxWidth) / 2;
      const boxLeft =
        player.facing > 0
          ? boxFront
          : player.el.offsetWidth - boxFront - boxWidth;
      player.attackBox.style.left = `${boxLeft}px`;
      player.attackBox.style.top = `${box.top + (box.height - boxHeight) / 2}px`;
      player.attackBox.style.width = `${boxWidth}px`;
      player.attackBox.style.height = `${boxHeight}px`;

      player.attacking = true;
      player.attackHit = false;
      player.attackAnimation = animation;
      player.attackFrame = 0;
      player.attackTimer = 0;
      player.attackBox.style.display = "none";
      setSprite(player, animation, 0);
    }

    function updateAnimation(player, dt) {
      if (player.attacking || player.blocking || player.beingHit) return;
      animateIdleOrRun(player, dt);
    }

    function endGame(winnerIndex) {
      gameOver = true;
      keys.clear();
      players.forEach((p) => {
        p.attackBox.style.display = "none";
      });
      const nextWins = [...matchWinsRef.current];
      nextWins[winnerIndex] += 1;
      matchWinsRef.current = nextWins;
      setMatchWins(nextWins);
      const winnerSlot = winnerIndex + 1;
      if (nextWins[winnerIndex] >= 2) {
        setWinner({ slot: winnerSlot, name: players[winnerIndex].name });
        saveResult(winnerSlot);
      } else {
        setRoundNumber((round) => round + 1);
      }
    }

    players.forEach((player, index) => {
      player.el.style.bottom = `${player.bottom}px`;
      player.el.style.left = `${player.x}px`;
      positionPlayerMarker(player);
      facePlayer(player, player.facing);
      updateHealthDisplay(player, index);
      setSprite(player, "idle", 0);
    });

    function faceOpponents() {
      const [leftPlayer, rightPlayer] =
        players[0].x <= players[1].x ? [players[0], players[1]] : [players[1], players[0]];
      facePlayer(leftPlayer, 1);
      facePlayer(rightPlayer, -1);
    }

    faceOpponents();

    function startBlocking(player) {
      if (player.attacking || player.beingHit || player.blockCooldownTimer > 0) return;
      player.blocking = true;
      player.blockTimer = blockDuration;
      player.knockbackVelocity = 0;
      player.knockbackTimer = 0;
      setSprite(player, player.sheets.block ? "block" : "attack", 0);
    }

    function stopBlocking(player) {
      if (!player.blocking) return;
      player.blocking = false;
      player.blockTimer = 0;
      player.blockCooldownTimer = blockCooldown;
    }

    function updateBlock(player, dt) {
      if (player.blocking) {
        player.blockTimer -= dt;
        if (player.blockTimer <= 0) stopBlocking(player);
      } else if (player.blockCooldownTimer > 0) {
        player.blockCooldownTimer = Math.max(0, player.blockCooldownTimer - dt);
      }
    }

    fitArenaToViewport();

    function onKeyDown(event) {
      if (gameOver) return;
      const key = getFightKey(event);
      const player = players.find((candidate) => Object.values(candidate.controls).includes(key));
      if (!player) return;
      event.preventDefault();
      if (keys.has(key)) return;
      keys.add(key);

      if (key === player.controls.block) startBlocking(player);
      else if (key === player.controls.attack2) attack(player, "attack2");
      else if (key === player.controls.attack) attack(player);
    }

    function onKeyUp(event) {
      const key = getFightKey(event);
      keys.delete(key);
      const player = players.find((candidate) => candidate.controls.block === key);
      if (player) stopBlocking(player);
    }

    function onBlur() {
      keys.clear();
      players.forEach(stopBlocking);
    }

    function update(time) {
      const dt = Math.min((time - lastTime) / 1000 || 0.016, 0.03);
      lastTime = time;
      faceOpponents();

      for (const player of players) {
        updateBlock(player, dt);
        updateHitAnimation(player, dt);
        updateKnockback(player, dt);
        const direction = getMoveDirection(player);

        if (direction !== 0 && !player.attacking && !player.blocking && !player.beingHit) {
          movePlayer(player, direction, player.moveSpeed * dt);
        }

        if (player.attacking) {
          const attackFrames = player.sheets[player.attackAnimation].frames;
          const middleAttackFrame = Math.floor(attackFrames / 2);
          const boxVisible = player.attackFrame === middleAttackFrame;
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
              player.attackHit = true;

              if (!target.blocking) {
                const baseDamage =
                  player.attackAnimation === "attack2"
                    ? player.heavyAttackDamage
                    : player.attackDamage;
                const damage = Math.max(
                  1,
                  Math.round(baseDamage * (0.9 + Math.random() * 0.2))
                );
                target.hp = Math.max(0, target.hp - damage);
                updateHealthDisplay(target, players.indexOf(target));
                takeHit(target, player, player.attackAnimation);

                if (target.hp === 0) {
                  endGame(players.indexOf(player));
                  return;
                }
              }
            }
          }

          if (player.attackFrame < attackFrames) {
            player.attackTimer += dt;
            const frameDelay =
              (player.attackAnimation === "attack2" && player.attack2FrameDelay) ||
              player.attackFrameDelay ||
              attackFrameDelay;
            if (player.attackTimer >= frameDelay) {
              player.attackTimer -= frameDelay;
              player.attackFrame += 1;
              if (player.attackFrame < attackFrames) {
                setSprite(player, player.attackAnimation, player.attackFrame);
              }
            }
          }

          if (player.attackFrame >= attackFrames) {
            player.attacking = false;
            player.attackFrame = 0;
            player.attackBox.style.display = "none";
          }
        }

        if (!player.attacking && !player.beingHit) {
          updateAnimation(player, dt);
        }
      }
      faceOpponents();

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
      faceOpponents();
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
  }, [p1Id, p2Id, p1Name, p2Name, characters, characterAttributesError, roundNumber]);

  return (
    <main
      className="arena"
      id="arena"
      ref={arenaRef}
      tabIndex={0}
      style={{ backgroundImage: `url("${process.env.PUBLIC_URL}/background.jpg")` }}
    >
      {(!characters || characterAttributesError) && (
        <div
          role={characterAttributesError ? "alert" : "status"}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0, 0, 0, 0.75)",
            color: "#fff",
            font: "16px Arial, sans-serif",
          }}
        >
          {characterAttributesError
            ? `Could not load fighter attributes: ${characterAttributesError}`
            : "Loading fighter attributes..."}
        </div>
      )}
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
      <div className="match-counter" role="status" aria-live="polite">
        <span>ROUND {roundNumber} / 3</span>
        <strong>P1 {matchWins[0]} - {matchWins[1]} P2</strong>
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
          <p>Final score: {matchWins[0]} - {matchWins[1]}</p>
       <div className="end-buttons">
         <button
        type="button"
        className="pixel-btn pixel-btn--primary"
        onClick={() => navigate("/character-select")}
        >
         Play Again
      </button>
      <button
        type="button"
        className="pixel-btn pixel-btn--secondary"
        onClick={() => navigate("/home")}
      >
        Home
      </button>
    </div>
    </div>
      )}
    </main>
  );
}