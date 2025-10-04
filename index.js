// Before we can call any function, we need a few variables such as set-interval which is a timing component
// We need to keep track of how many seconds have elapsed, which stop counting when stop is hit, and gets reset when the reset button is hit
let secondsElapsed = 0;
let interval = null;    
// Next we grab the header tag, to be modified
const time = document.getElementById("time")
const startStop = document.getElementById("startStop")  // Get the element by ID 'startStop' as defined in the HTML

// Initial display setup
time.innerHTML = "00:00:00";

// Create a padStart function, this is a helper function we can call inside setTime function for 2 digits display
function padStart(value) {
    return String(value).padStart(2, "0")  // we take the numbers from minutes and seconds and convert it to a string. 2 rep the number of characters and "0" is the character we want o pair with existing character if it is not 2 digits long
};

// Create a function to update the time display as the clock counts
function setTime(){
    const totalMinutes = Math.floor(secondsElapsed / 60)     // We need to get the time elapsed in minutes and seconds. Use .floor method ensures we round down to the nearest whole number
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60   
    const seconds = secondsElapsed % 60     // Modus operator is a remainder operator
    time.innerHTML = `${padStart(hours)}:${padStart(minutes)}:${padStart(seconds)}`;    // Update the display in HH:MM:SS format. see padStart function
};

function timer() {  // The core timer function, called every second
    secondsElapsed++;   // ++ simply means add 1, then call setTime function
    setTime()   // This calls the setTime function and enable the timer to display time elapsed
};

// We have to declare the function for the 3 buttons in html: start, stop, reset

function startClock() {
    if (interval) stopClock();  // We call on stopClock function, this stops the counts and enable counting to start again at the interval it stop exactly. This also ensures that the function cannot start multiple times
    // create an interval, that can run at anu predefined period of time
    interval = setInterval(timer, 1000)  // We call timer function which sets the timer to milliseconds, as the first arguement to setInterval function
    startStop.innerHTML = "Stop";
    startStop.className = "Stop-btn";
};

function stopClock() {
    clearInterval(interval);     // This essentially stops count, it dosen't change what appears in the display
    interval = null;    // Set interval back to null to indicate it is stopped
    startStop.innerHTML = "Start";
    startStop.className = "start-btn";
};

function resetClock() {
    stopClock()     // Call stopClock function
    secondsElapsed = 0;
    setTime()   // Call setTime function. This sets display back to 0
    startStop.innerHTML = "Start";
    startStop.className = "start-btn";
};
//  We create toggle Functionality for Start/Stop
document.getElementById("startStop").addEventListener("click", function() {
    // If 'interval' is null, the timer is stopped, so we start it.
    // If 'interval' has a value, the timer is running, so we stop it.
    if (interval) {
        stopClock();
    } else {
        startClock();
    }
});

// Then we add listener for Reset Button to clear already time display
document.getElementById("clear").addEventListener("click", resetClock);