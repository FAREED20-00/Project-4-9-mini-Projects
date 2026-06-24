// Returns the number of hours slept for a given day
const getSleepHours = day => {
  day = day.toLowerCase();

  switch (day) {
    case 'monday':
      return 8;
    case 'tuesday':
      return 7;
    case 'wednesday':
      return 8;
    case 'thursday':
      return 6;
    case 'friday':
      return 7;
    case 'saturday':
      return 9;
    case 'sunday':
      return 8;
    default:
      return 'Invalid day!';
  }
};

// Returns the total actual sleep hours for the week
const getActualSleepHours = () =>
  getSleepHours('monday') +
  getSleepHours('tuesday') +
  getSleepHours('wednesday') +
  getSleepHours('thursday') +
  getSleepHours('friday') +
  getSleepHours('saturday') +
  getSleepHours('sunday');

// Returns the ideal sleep hours for the week
const getIdealSleepHours = (idealHours = 8) => {
  return idealHours * 7;
};

// Calculates and displays sleep debt information
const calculateSleepDebt = () => {
  const actualSleepHours = getActualSleepHours();
  const idealSleepHours = getIdealSleepHours(8);

  if (actualSleepHours === idealSleepHours) {
    console.log(
      `You got the perfect amount of sleep this week! (${actualSleepHours} hours)`
    );
  } else if (actualSleepHours > idealSleepHours) {
    console.log(
      `You got ${
        actualSleepHours - idealSleepHours
      } hour(s) more sleep than needed this week.`
    );
  } else {
    console.log(
      `You should get some rest. You are ${
        idealSleepHours - actualSleepHours
      } hour(s) short of your ideal sleep this week.`
    );
  }
};

// Start the program
calculateSleepDebt();