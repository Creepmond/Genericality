import { numberOfDims } from "./config.js";
import { queryElements } from "../format.js";
import { ordinal, dimension } from "../vars.js";



/// Constants

export const miscDisplay = {
  time: ''
};
export function assignTime() {miscDisplay.time = document.querySelector('.time-value')}



//* defines resources, bought, multiplier, cost, rate
export const dimDisplay = {
  //ill have to leave this blank because body.js imports this (in which case any querySelector would fail because the element wont even be made yet
  res: [], 
  bought: [''],
  mult: [''],
  cost: [''],
  rate: [],

  //mostly ignore this
  rateIncr: ''
};

//* populates the dimDisplay objects
export function populateDimDisplay(dims) {
  //since res[0] and rate[0] isnt made yet, ill declare it here
  queryElements(dimDisplay.res, '.points .counter .value')
  queryElements(dimDisplay.rate, '.points .per-sec .mult')

  //mostly ignore this
  dimDisplay.rateIncr = document.querySelector('.points .per-sec .increment');

  for (let i = 1; i <= dims; i++) {
     //* gets dim displays for dim 'res', 'bought', 'mult', 'cost', and 'rate'
    queryElements(dimDisplay.res, `.${ordinal.english[i]}-gen .res`)
    queryElements(dimDisplay.bought, `.${ordinal.english[i]}-gen .tooltip-body`)
    queryElements(dimDisplay.mult, `.${ordinal.english[i]}-gen .name .mult`)
    queryElements(dimDisplay.cost, `.${ordinal.english[i]}-gen .gen-buy`)

    //there is an if statement here because the last dim will never have a polnomial growth
    if (i < dims) {
      queryElements(dimDisplay.rate, `.${ordinal.english[i]}-gen .mult.per-sec`)
    };
  }
};

/// END - Constants





/// Functions

export const find = {
  IfBuyable(dim) {
    if (dimension.res[0] >= dimension.cost[dim]) {
      dimDisplay.cost[dim].classList.add('is-buyable')
    }
    else {
      dimDisplay.cost[dim].classList.remove('is-buyable')
    }
  },

  Buyables() {
    for(let i = 1; i <= numberOfDims; i++) {
      find.IfBuyable(i);
    }

  }

};

/// END - Functions