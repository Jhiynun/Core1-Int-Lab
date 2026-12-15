// STEP 1: Find the element where the time goes.
    var clock = document.querySelector('#clock');
    var face = document.querySelector('.face');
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

        // padStart adds a 0 in front of single numbers: 7 becomes 07
        var hh = String(h).padStart(2, '0');
        var mm = String(m).padStart(2, '0');
        var ss = String(s).padStart(2, '0');

        clock.textContent = hh + ':' + mm + ':' + ss;

        // STEP 3: Your design. Change how the clock looks depending on the time.

        // the hands: one full circle is 360 degrees
        // seconds and minutes have 60 steps -> 6 degrees each
        // hours have 12 steps -> 30 degrees each (+ a little bit for the minutes)
        secondHand.style.transform = 'rotate(' + (s * 6) + 'deg)';
        minuteHand.style.transform = 'rotate(' + (m * 6) + 'deg)';
        hourHand.style.transform = 'rotate(' + ((h % 12) * 30 + m * 0.5) + 'deg)';

        // the letters: there are 13 letters, so the second hand passes
        // a new one about every 4.6 seconds (60 / 13).
        // the ones it already passed get full color, so the sentence
        // "생각이 많아지면 용기를 잃는 법" gets written once a minute.
        var count = Math.floor(s / 60 * 13);   // 0 to 12
        for (var i = 0; i < letters.length; i++) {
            if (i < count) {
                letters[i].classList.add('on');
            } else {
                letters[i].classList.remove('on');
            }
        }

        // colors: only two, blue (bleu nuage) and yellow (jaune limoncello)
        var blue = '#8BA2F0';
        var yellow = '#FFFF8B';

        if (h < 12) {
            // morning: yellow page, yellow clock
            document.body.style.backgroundColor = yellow;
            document.body.style.color = blue;
            face.style.backgroundColor = yellow;
            face.style.borderColor = blue;
            face.style.color = blue;
        } else if (h < 18) {
            // afternoon: blue page, yellow clock
            document.body.style.backgroundColor = blue;
            document.body.style.color = yellow;
            face.style.backgroundColor = yellow;
            face.style.borderColor = yellow;
            face.style.color = blue;
        } else {
            // evening and night: the clock turns blue too
            document.body.style.backgroundColor = blue;
            document.body.style.color = yellow;
            face.style.backgroundColor = blue;
            face.style.borderColor = yellow;
            face.style.color = yellow;
        }
    }

// STEP 4: Run tick once now, then again every 1000 milliseconds (1 second).
    tick();
    setInterval(tick, 1000);
