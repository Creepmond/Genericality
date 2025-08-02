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

//* sorts an array to ascending order, along with its position (if inputted)
export function ascendSort(array, position = '') {
  if (position == '') {
    return array.sort((a, b) => a - b);
  } else {
   const toCompare = `a.${position} - b.${position}`
    return array.sort((a, b) => toCompare);   
  }
};

/// END - Array





/// String

//* formats everything to a standard notation
//here, while i dont think minFrac would be used, is valued to only be effective when its greater than 0, because min should always be of a lesser number lest we are returned an undefined number
export const format = {
  Locale(value, fracs = 0, minFrac = 0) {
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
      });
    };
  }
};

//* uses JSON.parse(JSON.stringify(content)) to remove the parameter from being a reference
//usually will be used to see console.log() using functions
export function removeReference(content) {
  return JSON.parse(JSON.stringify(content))
};

/// END - String