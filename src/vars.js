import { queryElements } from "./format.js";



/// Interactive Variables

//* produced, resources, bought, multiplier, cost, scaling (initial, post), rate
export let dimension = {
  //this means how many the dimension has BEEN produced. hence, the last dimension will never be used (tho 6 in particular might, these are just what ive added so far)
  produced: [
    0, //[0] point
    0, //[1] gen1, line
    0, //[2] gen2, plane
    0, //[3] gen3, volume
    0, //[4] gen4, tesseract
    0, //[5] gen5, penteract
    '', //[6] gen6, hexeract
  ],
  //this means how MANY dimensions there are (produced + bought)
  res: [
    1, //[0]
    0, //[1]
    0, //[2]
    0, //[3]
    0, //[4]
    0, //[5]
    0, //[6]
  ],
  bought: [
    '', //[0] leaving these out for simplicity
    0, //[1]
    0, //[2]
    0, //[3] 
    0, //[4]
    0, //[5]
    0, //[6]
  ],
  mult: [
    '', //[0]
    1, //[1]
    1, //[2]
    1, //[3] 
    1, //[4]
    1, //[5]
    1, //[6]
  ],
  cost: [
    '', //[0]
    1, //[1]
    25, //[2]
    120, //[3] 
    6000, //[4]
    0, //[5]
    0, //[6]
  ],
  scaling: {
    intl: [
      '', //[0]
      10, //[1]
      15, //[2]
      25, //[3] 
      50, //[4]
      0, //[5]
      0, //[6]
    ],
    post: [
      '', //[0]
      150, //[1]
      1000, //[2]
      0, //[3] 
      0, //[4]
      0, //[5]
      0, //[6]
    ]
  },
  rate: [
    '',
    '', //[1]
    '', //[2]
    '', //[3] 
    '', //[4]
    '', //[5]
    '', //[6]
    //* last dim should never be used. for now this is just a placeholder since its guaranteed 6 will be used later
  ],
  rateIncr: ''
};
// i wont add this yet so for now its just useless
export let decayBonus = 1;

/// END - Interactive Variables





/// Component Variables

//* used for creating html, querying classes, or defining other types of constants
export const ordinal = {
  english: [
    'nought',
    'first',
    'second',
    'third',
    'fourth',
    'fifth',
    'sixth',
    'seventh',
    'eight',
  ],
  arabic: [
    '0th',
    '1st',
    '2nd',
    '3rd',
    '4th',
    '5th',
    '6th',
    '7th',
    '8th',
  ]  
};

//used for balancing only. otherwise, dont load
export let timeSinceLastPurchase = 0;
export const timerDisplay = document.querySelector('.time-value')

/// END - Component Variables





/// Element Variables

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

//* declares the dimDisplay objects
export function declareDimDisplay(dims) {
  //since res[0] and rate[0] isnt made yet, ill declare it here
  queryElements(dimDisplay.res, '.points #counter-value')
  queryElements(dimDisplay.rate, '.points .per-sec .mult')

  //mostly ignore this
  dimDisplay.rateIncr = document.querySelector('.points .per-sec .increment');

  for (let i = 1; i <= dims; i++) {
     //* gets dim displays for dim 'res', 'bought', 'mult', 'cost', and 'rate'
    queryElements(dimDisplay.res, `.${ordinal.english[i]}-gen .gen-res`)
    queryElements(dimDisplay.bought, `.${ordinal.english[i]}-gen .tooltip-body`)
    queryElements(dimDisplay.mult, `.${ordinal.english[i]}-gen .gen-name .gen-mult`)
    queryElements(dimDisplay.cost, `.${ordinal.english[i]}-gen .gen-buy`)

    //there is an if statement here because the last dim will never have a polnomial growth
    if (i < dims) {
      queryElements(dimDisplay.rate, `.${ordinal.english[i]}-gen .gen-mult.per-sec`)
    };
  };
};

/// END - Element Variables
