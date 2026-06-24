// Generate a random race number between 0 and 999
let raceNumber = Math.floor(Math.random() * 1000);

// Indicates whether the runner registered early
const registeredEarly = true;

// Runner's age
const age = 25;

// Early adult runners get a race number of 1000 or greater
if (age > 18 && registeredEarly) {
  raceNumber += 1000;
}

// Determine race time based on age and registration status
if (age > 18 && registeredEarly) {
  console.log(
    `Runner #${raceNumber}, you will race at 9:30 am.`
  );
} else if (age > 18 && !registeredEarly) {
  console.log(
    `Runner #${raceNumber}, you will race at 11:00 am.`
  );
} else if (age < 18) {
  console.log(
    `Runner #${raceNumber}, you will race at 12:30 pm.`
  );
} else {
  console.log(
    `Runner #${raceNumber}, please see the registration desk.`
  );
}