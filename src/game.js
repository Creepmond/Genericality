import { numberOfDims, showTimeSinceLastPurchase, tickrate } from './component/config.js';
import { format, ascendSort, removeReference } from './format.js';
import { dimension, decayBonus, time } from './vars.js'
import { dimDisplay, miscDisplay, find } from './component/element.js';



/// Conditionals

function timeEnabled() {
  if (showTimeSinceLastPurchase == true) {
    return true
  }
}

function hasProduction(dim) {
  if (dimension.rate[dim] > 0) {
    return true
  }
}

function hasResource(dim) {
  if (dimension.res[dim] > 0) {
    return true
  }
}

function isAffordable(dim) {
  if (dimension.res[0] >= dimension.cost[dim]) {
    return true
  }
}

//this has a very dumb logic:
  //if dim0-4, apply after 3 purchases
  //if dim5-n, apply after 1 purchase
function shouldApplyPostScale(dim) {
  if (dim <= 4 && dimension.bought[dim] >= 3) {
    return true
  }
  else if (dim >= 5 && dimension.bought[dim] >= 1) {
    return true
  }
}

/// END - Conditionals





/// Passive
//* includes functions such as formats, passive gain, etc etc (couldnt think of any other examples lol)
//or functions that the player have no "real" control over

if (tickrate > 0) {
  setInterval(updateDimensions, 1000 / tickrate)
};

function updateDimensions() {
  //* calculates dim 'resource', and 'rate'; and then edits their dim display
  //index set at 'noOfDims - 1' is because the highest dim wont ever actually increase
  for (let i = (numberOfDims - 1); i >= 0; i--) {
    //* highest -> lowest for the fastest
    dimension.produced[i] += ( dimension.res[i+1] * dimension.mult[i+1] ) / tickrate;
    dimension.res[i] += ( dimension.res[i+1] * dimension.mult[i+1] ) / tickrate;

    //([higher dim amount] * [higher dim mult]) / [dim res (if != 0)]
    if (hasResource(i) > 0) {
      dimension.rate[i] = ( dimension.res[i+1] * dimension.mult[i+1] ) / dimension.res[i]
    }
    //this is rate 'increment'
    dimension.rateIncr = ( dimension.res[1] * dimension.mult[1] );


    //* edits dim displays
    if (i !== 0 && hasProduction(i-1)) {
      dimDisplay.res[i].innerText = format.Locale(dimension.res[i]);
    } else if (hasProduction(i)) {
      dimDisplay.res[i].innerText = format.Locale(dimension.res[i], 1);
    };

    //again, only if rate != 0
    if (hasProduction(i)) {
      dimDisplay.rate[i].innerText = `(${format.Locale(dimension.rate[i], 3)} OoM)`;
    } else {
      dimDisplay.rate[i].innerText = '';
    }
  };
  find.Buyables();

  //* edits dim display of 'point per sec (increment)'
  dimDisplay.rateIncr.innerText = format.Locale(dimension.rateIncr);

  
  
  //* time stuff
  if (timeEnabled) {
    time.SinceLastPurchase += ( 1 / tickrate );
    miscDisplay.time.innerText = `${format.Locale(time.SinceLastPurchase, 2)}s`
  }
};

/// END -  Passive





/// Interactivity

//* purchases dims and updates visuals
export function buyGen(dim) {
  if (isAffordable(dim)) {
    //* calculates 'point' deduction, increases 'cost'; 'dim res and bought' increase
    dimension.res[0] -= dimension.cost[dim];
    dimension.bought[dim]++;
    dimension.res[dim]++;

    if (shouldApplyPostScale(dim)) {
      dimension.cost[dim] *= dimension.scaling.post[dim]
    } else {
      dimension.cost[dim] *= dimension.scaling.intl[dim]
    };
    
    //* calculates the mult (applies after the first purchase)
    //this should be changed later because this logic is only for if the per-buy bonus is 2 or less
    dimension.mult[dim] = 2 ** (dimension.bought[dim] - 1);

    //* edits dim display of dim 'cost', 'bought', then 'mult'
    dimDisplay.res[0].innerText = format.Locale(dimension.res[0]);
    dimDisplay.res[dim].innerText = format.Locale(dimension.res[dim]);
    dimDisplay.cost[dim].innerText = format.Locale(dimension.cost[dim]);
    dimDisplay.bought[dim].innerText = format.Locale(dimension.bought[dim]);
    dimDisplay.mult[dim].innerText = `(×${format.Locale(dimension.mult[dim], 2)})`

    find.Buyables(dim)

    if (timeEnabled) {
      time.SinceLastPurchase = 0;
    }
  }
};

/// END - Interactivity



//8 43 38 for arrays and stuff
//12 58 11 for when i began modules. probably should go back a bit if i ever decide to return. i think its.. not very understanble for me, doesnt work at all