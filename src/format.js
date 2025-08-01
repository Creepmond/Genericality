/// HTML

//* formats an HTML creation page
export function createSection(containerClass, content) {
  const container = document.querySelector(`.${containerClass}`);
  const contentToAdd = content;

  return container.innerHTML += contentToAdd;
};

/// END - HTML





/// Array

//* formats a function that pushes 'already query-selected' element to an array
export function queryElements(array, className) {
  return array.push(document.querySelector(`${className}`));
}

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

/// END - String