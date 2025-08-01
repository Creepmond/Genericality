import { numberOfDims } from './component/body.js';
import { dimension, decayBonus, dimDisplay, timeSinceLastPurchase, timerDisplay} from './vars.js'
import { format } from './format.js';



/// General

//* defines the "requested" frames per second
//if set to 0, this doesnt activate
const tickrate = 30;
if (tickrate > 0) {
  setInterval(updateDimensions, 1000 / tickrate)
}

/// END - General





/// Passive Functions

//* includes functions such as formats, passive gain, etc etc (couldnt think of any other examples lol)
//or functions that the player have no "real" control over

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

function updateDimensions() {
  //* calculates dim 'resource', and 'rate'; and then edits their dim display
  //index set at 'noOfDims - 1' is because the highest dim wont ever actually increase
  for (let i = (numberOfDims - 1); i >= 0; i--) {
    //* highest -> lowest for the fastest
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
    }

    //again, only if rate != 0
    if (hasProduction(i)) {
      dimDisplay.rate[i].innerText = `(${format.Locale(dimension.rate[i], 3)} OoM)`;
    } else {
      dimDisplay.rate[i].innerText = '';
    };
  };

  //* edits dim display of 'point per sec (increment)'
  dimDisplay.rateIncr.innerText = format.Locale(dimension.rateIncr);
  
};

/// END -  Passive Functions





/// Interactive Functions

//* purchases dims and updates visuals
export function buyGen(dim) {
  if (dimension.res[0] >= dimension.cost[dim]) {
    //* calculates 'point' deduction, increases 'cost'; 'dim res and bought' increase
    dimension.res[0] -= dimension.cost[dim];
    dimension.cost[dim] *= dimension.scaling.intl[dim];
    dimension.bought[dim]++;
    dimension.res[dim]++;
    
    //* calculates the mult (applies after the first purchase)
    //this should be changed later because this logic is only for if the per-buy bonus is 2 or less
    dimension.mult[dim] = 2 ** (dimension.bought[dim] - 1);

    //* edits dim display of dim 'cost', 'bought', then 'mult'
    dimDisplay.cost[dim].innerText = format.Locale(dimension.cost[dim]);
    dimDisplay.bought[dim].innerText = format.Locale(dimension.bought[dim]);
    dimDisplay.mult[dim].innerText = `(×${format.Locale(dimension.mult[dim], 2)})`;
  }
}

/// END - Interactive Functions



//8 43 38 for arrays and stuff
//12 58 11 for when i began modules. probably should go back a bit if i ever decide to return. i think its.. not very understanble for me, doesnt work at all