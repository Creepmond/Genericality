/// Interactive Variables

//* resources, bought, multiplier, cost, scaling (initial, post), rate
export let dimension = {
  res: [
    1, //[0] point
    0, //[1] gen1, line
    0, //[2] gen2, plane
    0, //[3] gen3, volume
    0, //[4] gen4, tesseract
    0, //[5] gen5, penteract
    0, //[6] gen6, hexeract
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
  ]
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


//* formats a function that pushes 'already query-selected' element to an array
function queryElements(array, className) {
  return array.push(document.querySelector(`${className}`));
}

//* defines resources, bought, multiplier, cost, rate
export const dimDisplay = {
  res: [
    document.getElementById('point-counter-value'),
  ],
  bought: [
    '',
  ],
  mult: [
    '',
  ],
  cost: [
    '',
  ],
  rate: [
    //* saving this in case i actually add one since i might
    //document.querySelector('')
    ''
  ]
};

//* declares the dimDisplay objects
export function declareDimDisplay(dims) {
  for (let i = 1; i <= dims; i++) {
     //* gets dim displays for dim resources
    queryElements(dimDisplay.res, `.${ordinal.english[i]}-gen .gen-res`)

     //* gets dim displays for dims bought.
    queryElements(dimDisplay.bought, `.${ordinal.english[i]}-gen .tooltip-body`)

    //* gets dim displays for dim mult
    queryElements(dimDisplay.mult, `.${ordinal.english[i]}-gen .gen-name .gen-mult`)
    ////const queryClass = `.${ordinal.english[i]}-gen .gen-name .gen-mult`;
    ////dimDisplay.mult.push(document.querySelector(queryClass));

    //* gets dim displays for dim cost
    queryElements(dimDisplay.cost, `.${ordinal.english[i]}-gen .gen-buy`)
    ////const queryClass = `.${ordinal.english[i]}-gen .gen-buy`;
    ////dimDisplay.cost.push(document.querySelector(queryClass));

    //* gets dim displays for dim rate.
    //there is an if statement here because the last dim will never have a polnomial growth
    if (i < dims) {
      queryElements(dimDisplay.rate, `.${ordinal.english[i]}-gen .gen-mult.per-sec`)
      ////const queryClass = `.${ordinal.english[i]}-gen .gen-mult.per-sec`;
      ////dimDisplay.rate.push(document.querySelector(queryClass))
    }
  } 
}

/// END - Element Variables
