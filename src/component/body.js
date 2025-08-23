import { numberOfDims, showTimeSinceLastPurchase} from './config.js';
import { createSection, format } from '../format.js';
import { ordinal, dimension, populateDimensions } from '../vars.js';
import { dimDisplay, populateDimDisplay, find, assignTime } from './element.js';
import { buyGen } from '../game.js';

/// Completing Variables

populateDimensions(numberOfDims);

/// END - Completing Variables





/// HTML

// *creates the header
createSection('.header-container',
  //--------------------------------
  `<div class="main-values">

    <div class="points">

      <span class="counter">

        You have
        <span class="value"></span>
        Points.

      </span>
    


      <span class="per-sec">

        Increases by
        <span class="increment">
          0
        </span>
        <span class="mult"></span>
        per second
      </span>

    </div>

  </div>`
);

createSection('.points .counter .value', format.Full(dimension.res[0], 1), true)

//* creates the timeSinceLastPurchase display (this is toggleable from line 4)
if (showTimeSinceLastPurchase === true) {
  createSection('.main-values', 
  //----------------------------
  `<span class="timer-counter">

      Time spanned from the previous purchase:
      <span class="time-value">
        0.00s
      </span>
      .
    </span>`
  );
};

//* creates the generators for the article
for (let i = 1; i <= numberOfDims; i++) {
  createSection('.generator-container',
  //--------------------------------------------
  `<div class="gen ${ordinal.english[i]}-gen">

    <span class="name">

      <span class="no"> ${ordinal.arabic[i]} </span>\
      <span class="term">
        Generator

        <span class="mult"></span>
      </span>
    </span>

    <span class="quantity">
      <span class="res"></span>
    </span>

    <div class="button-container">

      <div class="tooltip-container">
        <span class="tooltip-body">0</span>
        <span class="tooltip-tail"></span>
      </div>
      <button class="gen-buy"></button>
    </div>

  </div>`
  );

  createSection(`.${ordinal.english[i]}-gen .mult`, `(×${format.Full(dimension.mult[i], 2)})`, true);
  createSection(`.${ordinal.english[i]}-gen .res`, format.Full(dimension.res[i]), true);
  createSection(`.${ordinal.english[i]}-gen .tooltip-body`, format.Full(dimension.bought[i]), true)
};

//* creates the dim rate element (except for the highest dim)
for (let i = 1; i < numberOfDims; i++) {
  createSection(`.${ordinal.english[i]}-gen .quantity`,
    `<span class="mult per-sec"></span>`
  );
};

/// END - HTML





/// Completing Visual Constants

populateDimDisplay(numberOfDims);
assignTime()

/// END - Completing Visual Constants





/// Visuals

//* updates generator costs
for (let i = 1; i <= numberOfDims; i++) {
  dimDisplay.cost[i].innerText = format.Full(dimension.cost[i]);
};

find.Buyables();

/// END - Visuals





/// Interactivity
//* generally adds the "addEvent Listener" for most things

//* [buy dims] does 'buyGen' on 'click
for (let i = 1; i <= numberOfDims; i++) {
  dimDisplay.cost[i].addEventListener('click', () => buyGen([i]));
};

/// END - Interactivity

console.log(format.Standard(9990, 1));