// Returns a random event
const getRandEvent = () => {
  const random = Math.floor(Math.random() * 3);

  if (random === 0) {
    return "Marathon";
  } else if (random === 1) {
    return "Triathlon";
  } else if (random === 2) {
    return "Pentathlon";
  }
};

// Returns the number of training days for an event
const getTrainingDays = (event) => {
  let days;

  if (event === "Marathon") {
    days = 50;
  } else if (event === "Triathlon") {
    days = 100;
  } else if (event === "Pentathlon") {
    days = 200;
  }

  return days;
};

// Global athlete name
const name = "Nala";

// Logs the athlete's event
const logEvent = (name, event) => {
  console.log(`${name}'s event is: ${event}`);
};

// Logs the athlete's training days
const logTime = (name, days) => {
  console.log(`${name}'s time to train is: ${days} days`);
};

// First athlete
const event = getRandEvent();
const days = getTrainingDays(event);

logEvent(name, event);
logTime(name, days);

// Second athlete
const event2 = getRandEvent();
const days2 = getTrainingDays(event2);
const name2 = "Warren";

logEvent(name2, event2);
logTime(name2, days2);