import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CharacterSelect.css';


export default function CharacterSelection() {
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fighters = {
      baira: { name: "Baira", image: "/Baira.png" },
      geo: { name: "Geo", image: "/Geo.png" },
      theresa: { name: "Theresa", image: "/terry.png" }, 
      theo: { name: "Theo", image: "/theo.png" }
    };

    const stages = [
      { image: "/school-hallway.png" },
      { image: "/computer-lab.webp" }
    ];

    const fighterButtons = document.querySelectorAll(".fighter");
    const playerTabs = document.querySelectorAll(".player-tab");
    const gameScreen = document.querySelector(".game-screen");
    const stageCard = document.querySelector(".stage-card");
    const selections = { p1: null, p2: null };
    const highlightedSelections = { p1: "baira", p2: "geo" };
    let activeSlot = "p1";
    let stageIndex = 0;

    function renderSelection() {
      Object.entries(highlightedSelections).forEach(([slot, fighterId]) => {
        const fighter = fighters[fighterId];
        const preview = document.querySelector(`#${slot}-preview`);
        const characterDisplay = document.querySelector(`#${slot}-character`);

        if (fighter.image) {
          const portrait = document.createElement("img");
          portrait.className = "player-portrait";
          portrait.src = fighter.image;
          portrait.alt = "";
          characterDisplay.replaceChildren(portrait);
          characterDisplay.classList.add("is-image");
        }
        characterDisplay.setAttribute("aria-label", fighter.name);
        characterDisplay.dataset.fighter = fighterId;
        preview.querySelector(".player-name").textContent = fighter.name;
        preview.querySelector(".selection-status").textContent = selections[slot]
          ? "Confirmed"
          : activeSlot === slot
            ? "Your turn to choose"
            : "Waiting for P1";
        document.querySelector(`#${slot}-unselect`).hidden = selections[slot] === null;
        preview.style.setProperty("--fighter-color", fighter.color);
      });

      playerTabs.forEach((tab) => {
        const isActive = tab.dataset.slot === activeSlot;
        tab.setAttribute("aria-current", isActive ? "step" : "false");
      });

      fighterButtons.forEach((button) => {
        const fighterId = button.dataset.player;
        button.setAttribute(
          "aria-pressed",
          String(activeSlot !== null && highlightedSelections[activeSlot] === fighterId)
        );

        button.querySelectorAll(".player-marker").forEach((marker) => {
          marker.hidden = selections[marker.dataset.slot] !== fighterId;
        });
      });

      const turnMessage = document.querySelector("#turn-message");
      turnMessage.classList.toggle("fight-ready", activeSlot === null);
      turnMessage.textContent = activeSlot
        ? `${activeSlot.toUpperCase()}'s turn: click to preview, then double-click to confirm.`
        : "FIGHT!";
    }

    fighterButtons.forEach((button) => {
      button.addEventListener("dblclick", () => {
        if (activeSlot === null) {
          return;
        }

        const confirmedSlot = activeSlot;
        highlightedSelections[confirmedSlot] = button.dataset.player;
        selections[confirmedSlot] = button.dataset.player;
        if (confirmedSlot === "p1") {
          activeSlot = selections.p2 === null ? "p2" : null;
        } else {
          activeSlot = selections.p1 === null ? "p1" : null;
        }
        renderSelection();
      }, { signal }); 

      button.addEventListener("click", () => {
        if (activeSlot === null) {
          return;
        }

        highlightedSelections[activeSlot] = button.dataset.player;
        renderSelection();
      }, { signal }); 
    });

    document.querySelectorAll(".unselect-button").forEach((button) => {
      button.addEventListener("click", () => {
        const slot = button.dataset.slot;
        selections[slot] = null;
        activeSlot = slot;
        renderSelection();
      }, { signal }); 
    });

    function changeStage(direction) {
      stageIndex = (stageIndex + direction + stages.length) % stages.length;
      renderStage();
    }

    function renderStage() {
      const stage = stages[stageIndex];
      const imageBackground = `url("${stage.image}") center / cover no-repeat`;
      document.querySelector("#stage-name").textContent = stage.name;
      gameScreen.style.setProperty(
        "--stage-background",
        `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), ${imageBackground}`
      );
      stageCard.style.setProperty("--stage-preview", imageBackground);
    }

    document.querySelector("#previous-stage").addEventListener("click", () => changeStage(-1), { signal });
    document.querySelector("#next-stage").addEventListener("click", () => changeStage(1), { signal });

    renderStage();
    renderSelection();

    return () => controller.abort();
  }, []); 

  return (
    <main className="game-screen">
      {/* ADDED: Back button (goes to the home menu) */}
      <button className="select-back-btn" type="button" onClick={() => navigate('/')}>
        &lt; Back
      </button>

      <section className="player-side player-side-left" id="p1-preview" aria-live="polite">
        <h2 className="player-name" id="p1-name">Baira</h2>
        <p className="selection-status" id="p1-status">Your turn to choose</p>
        <button className="unselect-button" id="p1-unselect" type="button" data-slot="p1" hidden>
          Unselect
        </button>
        <div className="player-character is-image" id="p1-character" role="img" aria-label="Baira">
          <img className="player-portrait" src="/Baira.png" alt="" />
        </div>
      </section>

      <section className="training-panel" aria-label="Training mode character select">
        <div className="map-selection">
          <div className="stage-picker" aria-label="Stage selection">
            <button className="arrow-button" id="previous-stage" type="button" aria-label="Previous stage">&lt;</button>
            <div className="stage-card">
              <span id="stage-name">School Hallway</span>
            </div>
            <button className="arrow-button" id="next-stage" type="button" aria-label="Next stage">&gt;</button>
          </div>
          <p className="round-time">Round Time: <strong>&infin;</strong></p>
        </div>

        <div className="player-tabs" aria-label="Player pick order" aria-live="polite">
          <span className="player-tab" data-slot="p1" aria-current="step">P1</span>
          <span className="player-tab" data-slot="p2" aria-current="false">P2</span>
        </div>

        <p className="selection-hint" id="turn-message" role="status" aria-live="polite">
          P1's turn: click to preview, then double-click to confirm.
        </p>
      </section>

      <section className="player-side player-side-right" id="p2-preview" aria-live="polite">
        <h2 className="player-name" id="p2-name">Geo</h2>
        <p className="selection-status" id="p2-status">Waiting for P1</p>
        <button className="unselect-button" id="p2-unselect" type="button" data-slot="p2" hidden>
          Unselect
        </button>
        <div className="player-character is-image" id="p2-character" role="img" aria-label="Geo">
          <img className="player-portrait" src="/Geo.png" alt="" />
        </div>
      </section>

      <section className="roster" aria-label="Character roster">
        <button className="fighter" type="button" data-player="baira" aria-label="Select Baira" aria-pressed="true">
          <img className="fighter-portrait" src="/Baira.png" alt="" />
          <span className="fighter-name">Baira</span>
          <span className="player-marker" data-slot="p1" hidden>P1</span>
          <span className="player-marker" data-slot="p2" hidden>P2</span>
        </button>
        <button className="fighter" type="button" data-player="geo" aria-label="Select Geo" aria-pressed="false">
          <img className="fighter-portrait" src="/Geo.png" alt="" />
          <span className="fighter-name">Geo</span>
          <span className="player-marker" data-slot="p1" hidden>P1</span>
          <span className="player-marker" data-slot="p2" hidden>P2</span>
        </button>
        <button className="fighter" type="button" data-player="theresa" aria-label="Select Theresa" aria-pressed="false">
          <img className="fighter-portrait" src="/terry.png" alt="" />
          <span className="fighter-name">Theresa</span>
          <span className="player-marker" data-slot="p1" hidden>P1</span>
          <span className="player-marker" data-slot="p2" hidden>P2</span>
        </button>
        <button className="fighter" type="button" data-player="theo" aria-label="Select Theo" aria-pressed="false">
          <img className="fighter-portrait" src="/theo.png" alt="" />
          <span className="fighter-name">Theo</span>
          <span className="player-marker" data-slot="p1" hidden>P1</span>
          <span className="player-marker" data-slot="p2" hidden>P2</span>
        </button>
      </section>
    </main>
  );
}