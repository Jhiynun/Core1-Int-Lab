// STEP 1: Find the elements I need.
    var hourHand = document.querySelector('.hour');
    var minuteHand = document.querySelector('.minute');
    var secondHand = document.querySelector('.second');
    var letters = document.querySelectorAll('.num');

// STEP 2: A function that reads the time and shows it.
    function tick() {

        var now = new Date();         // the current date and time
        var h = now.getHours();       // 0 to 23
        var m = now.getMinutes();     // 0 to 59
        var s = now.getSeconds();     // 0 to 59

        // one full circle is 360 degrees
        // seconds and minutes: 60 steps -> 6 degrees each
        // hours: 12 steps -> 30 degrees each (+ a little bit for the minutes)
        secondHand.style.transform = 'rotate(' + (s * 6) + 'deg)';
        minuteHand.style.transform = 'rotate(' + (m * 6) + 'deg)';
        hourHand.style.transform = 'rotate(' + ((h % 12) * 30 + m * 0.5) + 'deg)';

        // STEP 3: My design.
        // There are 13 letters around the clock, so the second hand passes
        // a new letter about every 4.6 seconds (60 / 13).
        // The letters it already passed turn red, so the sentence
        // "생각이 많아지면 용기를 잃는 법" gets written once every minute.
        var count = Math.floor(s / 60 * 13);   // 0 to 12
        for (var i = 0; i < letters.length; i++) {
            if (i < count) {
                letters[i].classList.add('on');
            } else {
                letters[i].classList.remove('on');
            }
        }

        // daytime: yellow clock on blue / night (after 6pm, before 6am): blue clock, yellow letters
        if (h >= 18 || h < 6) {
            document.body.classList.add('night');
        } else {
            document.body.classList.remove('night');
        }
    }

// STEP 4: Run tick once now, then again every 1000 milliseconds (1 second).
    tick();
    setInterval(tick, 1000);
