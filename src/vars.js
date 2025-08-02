import { numberOfDims } from "./component/config.js";



/// Interactive Variables

//* produced, resources, bought, multiplier, cost, scaling (initial, post), rate
export let dimension = {
  //this means how many the dimension has BEEN produced. hence, the last dimension will never be used
  produced: [''],
  //this means how MANY dimensions there are (produced + bought)
  res: [
    1, //[0]
    0, //[1]
    0, //[2]
    0, //[3]
    0, //[4]
    0, //[5]
    0, //[6]
    0, //[7]
    0, //[8]
  ],
  bought: [
    '', //[0] leaving these out for simplicity
    0, //[1]
    0, //[2]
    0, //[3] 
    0, //[4]
    0, //[5]
    0, //[6]
    0, //[7]
    0, //[8]
  ],
  mult: [''],
  cost: [
    '', //[0]
    1, //[1]
    50, //[2]
    1000, //[3] 
    40000, //[4]
    1000000, //[5]
    1e12, //[6]
  ],
  scaling: {
    intl: [
      '', //[0]
      10, //[1]
      100, //[2]
      1000, //[3] 
      50, //[4]
      0, //[5]
      0, //[6]
    ],
    post: [
      '', //[0]
      250, //[1]
      1000, //[2]
      0, //[3] 
      0, //[4]
      0, //[5]
      0, //[6]
    ]
  },
  rate: [''],
  rateIncr: ''
};

export function populateDimensions(dim) {
  for (let i = 1; i <= dim; i++) {
    dimension.mult.push(1);
    dimension.rate.push('')
  };

  for (let i = 0; i < dim; i++) {
    dimension.produced.unshift(0)
  }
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
export let time = {
  SinceLastPurchase: 0,
}

/// END - Component Variables