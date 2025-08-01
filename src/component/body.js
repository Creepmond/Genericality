import { ordinal, dimension, dimDisplay, declareDimDisplay } from '../vars.js';
import { buyGen } from '../main.js'

export let numberOfDims = 4;
const showTimeSinceLastPurchase = false;



/// Passive Body

//* formats an HTML creation page
function createSection(containerClass, content) {
  const container = document.querySelector(`.${containerClass}`);
  const contentToAdd = content;

  return container.innerHTML += contentToAdd;
}

// *creates the header
createSection('header-container',
  //--------------------------------
  `<div class="main-values">
    <span class="point-counter">

      You have
      <span id="point-counter-value">
        1.0
      </span>
      Points.

    </span>
  </div>`
)

//* creates the timeSinceLastPurchase display (this is toggleable from line 4)
if (showTimeSinceLastPurchase === true) {
  createSection('main-values', 
  //----------------------------
  `<span class="timer-counter">

      Time spanned from the previous purchase:
      <span class="time-value">
        0.00s
      </span>
      .
    </span>`
  )
}

//* creates the generators for the article
for (let i = 1; i <= numberOfDims; i++) {
  createSection('generator-container',
  //--------------------------------------------
  `<div class="gen ${ordinal.english[i]}-gen">

    <span class="gen-name">
      ${ordinal.arabic[i]} Generator

      <span class="gen-mult">
        (×1.00)
      </span>
    </span>

    <span class="gen-quantity">
      <span class="gen-res">
        0
      </span>

      <span class="gen-mult per-sec">
        (0.000 OoM/s)
      </span>
    </span>

    <div class="button-container">

      <div class="tooltip-container">
        <span class="tooltip-body">0</span>
        <span class="tooltip-tail"></span>
      </div>
      <button class="gen-buy">
        0
      </button>
    </div>

  </div>`
  )
}

//* formats everything to a standard notation
export function formatLocale(value, minFrac = 0, maxFrac = 0) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: minFrac,
    maximumFractionDigits: maxFrac
  })
}

/// END - Passive Body





/// Visuals

//* sets up dim displays
declareDimDisplay(numberOfDims)

//* updates generator costs
for (let i = 1; i <= numberOfDims; i++) {
  dimDisplay.cost[i].innerText = formatLocale(dimension.cost[i]);
}

//for now i dont see a need to make this more complex
//* adds dim 1 class "is-buyable" because you naturally can given you have 1 point and it costs 1
dimDisplay.cost[1].classList.add('is-buyable')

/// END - Visuals





/// Interactive Body

//* makes the buy dims actually interactive
for (let i = 1; i <= numberOfDims; i++) {
  dimDisplay.cost[i].addEventListener('click', () => buyGen([i]));
}

/// END - Interactive Body