import { dimension, decayBonus, dimDisplay,  timeSinceLastPurchase, timerDisplay} from './vars.js'
import { numberOfDims, formatLocale } from './component/body.js';



/// General

//* defines the "requested" frames per second
const tickrate = 0;
if (tickrate > 0) {
  setInterval(updateDimensions, 1000 / tickrate)
}

/// END - General





/// Passive Functions
//* includes functions such as formats, passive gain, etc etc (couldnt think of any other examples lol)
//or functions that the player have no "real" control over

function updateDimensions() {
  //* calculates dim 'resource', and 'rate'
  //index set at 'noOfDims - 1' is because the highest dim wont ever actually increase
  for (let i = (numberOfDims - 1); i >= 0; i--) {
    
  }
    //* calculates dim res (highest -> lowest for the fastest)
    //([higher dim amount] * [higher dim mult]) / [dim amount]
  
}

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
    dimension.mult[dim] = 2 ** (dimension.bought - 1);

    //* edits dim display of dim 'cost', 'bought', then 'mult'
    dimDisplay.cost[dim].innerText = formatLocale(dimension.cost[dim]);
    dimDisplay.bought[dim].innerText = formatLocale(dimension.bought[dim]);
    dimDisplay.mult[dim].innerText = `(×${formatLocale(dimension.mult[dim])}`;
  }
}

/// END - Interactive Functions




//calculates dim resources, rate; and edits display of dim resources (increases time and edits the display but i can delete this later)
function updateDimensions1() {
  //calculating dim res (it should be highest dim -> lowest for most speed i think)
  for (let i = numberOfDims; i > 0; i--) {
    dimension.res[i-1] += dimension.res[i] / tickrate;
  }

  //calculating dims rate
  for (let i = 0; i < numberOfDims; i++) {
    if (dimension.res[i] > 0) {
      dimension.rate[i] =
      ( decayBonus * dimension.res[i+1] * dimension.mult[i+1] ) / dimension.res[i];
    }
    //([higher dim amount] * [higher dim mult]) / [dim amount]
  }


  //editing Display of dim res 0
  dimDisplay.res[0].innerText = dimension.res[0].toLocaleString("en-US", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    })

  for (let i = 1; i <= numberOfDims; i++) {
    //editing Display of dim res 1 to 8
    dimDisplay.res[i].innerText = dimension.res[i].toLocaleString("en-US", {
      maximumFractionDigits: 0 
    });

     //editing Display of dims rate 0-3, not 4 because currently its unreachable 
    dimDisplay.rate[i].innerText = 
    `(+${dimension.rate[i].toLocaleString("en-US", {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    })} OoM/s)`
  }



  //delete later
  time += 1 / tickrate;
  timer.innerText = `${time.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}s`
}

function genBuy1(dim) {
  if (dimension.res[0] >= dimension.cost[dim]) {
    //calculates point deduction, then multiply cost, then actual dim increase and bought
    dimension.res[0] -= dimension.cost[dim];
    dimension.cost[dim] *= dimension.scaling.intl[dim];
    dimension.res[dim]++;
    dimension.bought[dim]++;

    //calculates the mult (effect only applies after)
    dimension.mult[dim] = 2 ** (dimension.bought - 1);

    //edits dim display of dim cost, dim bought, then dim mult
    dimDisplay.cost[dim].innerText = dimension.cost[dim].toLocaleString()
    ////dimDisplay.bought[dim].innerText = dimension.bought[dim].toLocaleString()
    dimDisplay.mult[dim].innerText = `×(${dimension.mult[dim].toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })})`



    time = 0;
  }
}



//8 43 38 for arrays and stuff
//12 58 11 for when i began modules. probably should go back a bit if i ever decide to return. i think its.. not very understanble for me, doesnt work at all