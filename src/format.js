import { notation } from "./vars.js";



/// HTML

//* formats an HTML creation page (if assign = true, it just turns it to another text instead)
export function createSection(containerClass, content, assign = false) {
  if (assign == false) {
    const container = document.querySelector(`${containerClass}`);
    const contentToAdd = content;

    return container.innerHTML += contentToAdd;
  }
  else {
    const container = document.querySelector(`${containerClass}`);
    const contentToChange = content;

    return container.innerText = contentToChange;
  }
};

/// END - HTML





/// Array

//* formats a function that pushes 'already query-selected' element to an array
export function queryElements(array, className) {
  return array.push(document.querySelector(`${className}`));
};

/// END - Array





/// String

//* formats everything to a standard notation
//here, while i dont think minFrac would be used, is valued to only be effective when its greater than 0, because min should always be of a lesser number lest we are returned an undefined number

//* these should be the FLOOR values, if possible (locale makes this a bit difficult, not to mention optimization, customization, and other -ions)

//Full: 1, 1.0; 1,000, 1,000.0
//^ (maybe redundant? idk, maybe a setting for which oom/illion its opted as)
//Standard: 1, 1.0; 1 K, 1.0 K
//Scientific: 1e0, 1.0e0; 1e3, 1.0e3 1.00e3
//exponent should be using the format.Full, so if i manage to squeeze break-infinity.js (assuming they havent already made a notation thing), there would be e1,000. i dont think itll actually cause damage after that. so thats all the rules

//Standard: 9.00 M, 90.0 M, 900 M
//Standard: 999.0, 9.9 K

//Mixed Scientific: (value, fracDigits, significantDigits, oom/illion before switching to standard)
//fracDigits is during a FULL notation, then significant is when it switches to STANDARD (i think it can be applicable for SCIENTIFIC as well)
//uses scientific after e33 or Dc

/*
export const format = {
  Full(value) {

  },

  Standard(value) {

  },

  Scientific(value, sigDigits = 3) {
    const logValue = Math.log(value)
    const mantissa = 3;

    return `${mantissa}.`
  },

  MixedScientific(value, oomStandard = 6, oomSci = 33, fracDigits = 0, sigDigits = 3) {
    if (value < (10 ** oomStandard)) {
      return format.Full(value)
    } else if (value < (10 ** oomSci)) {
      return format.Standard(value)
    } else {
      return format.Scientific(value)
    }
  }
}
  */

export const format = {
  Full(value, fracs = 0, minFrac = 0) {
    if (minFrac == 0) {
      return value.toLocaleString("en-US", {
        maximumFractionDigits: fracs,
        minimumFractionDigits: fracs
      });
    }
    else if (minFrac > 0) {
      return value.toLocaleString("en-US", {
        maximumFractionDigits: fracs,
        minimumFractionDigits: minFrac
      })
    }
  },
  Standard(value,) {
    if (value > 0) {
      const logValue = Math.log10(value);

      const mantissa = 10 ** (logValue % 3);
      const illion = Math.floor(logValue / 3); //checks which illion it would be
      
      const number = `${format.Full(mantissa)} ${notation.Standard[illion]}`;

      return number;
    }
    else {
      return 0
    }
  }
};

//* uses JSON.parse(JSON.stringify(content)) to remove the parameter from being a reference
//usually will be used to see console.log() using functions
export function removeReference(content) {
  return JSON.parse(JSON.stringify(content))
};

/// END - String