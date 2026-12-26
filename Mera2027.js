//@input Asset.Texture[] results {"hint":"main, paisa, topper, travel, glow, nautanki, golden"}
//@input Asset.Texture mystery
//@input Component.Image card1
//@input Component.Image card2
//@input Component.Text prompt
//@input Component.AudioComponent ding {"hint":"optional"}

var weights = [18, 16, 16, 16, 16, 15, 3];
var SPIN_TIME = 1.6, STEP = 0.09;
var cards = [script.card1, script.card2];
var state = [];

// each card needs its own material, or both faces show the same picture
cards.forEach(function (c) { c.mainMaterial = c.mainMaterial.clone(); });

function show(i, tex) { cards[i].mainPass.baseTex = tex; }

function reset() {
    state = [{ spin: false, result: -1 }, { spin: false, result: -1 }];
    show(0, script.mystery);
    show(1, script.mystery);
    script.prompt.text = "2027 mein tum kya banoge?\nMuh kholo!";
}

function pick() {
    var r = Math.random() * 100, sum = 0;
    for (var i = 0; i < weights.length; i++) {
        sum += weights[i];
        if (r < sum) return i;
    }
    return 0;
}

function start(i) {
    var s = state[i];
    if (s.spin || s.result >= 0) return;
    s.spin = true; s.time = 0; s.next = 0; s.frame = 0;
}

function finish(i) {
    var s = state[i];
    s.spin = false;
    s.result = pick();
    show(i, script.results[s.result]);
    if (script.ding) script.ding.play(1);
    if (state[0].result >= 0 && state[1].result >= 0) {
        var score = 70 + Math.floor(Math.random() * 31);
        script.prompt.text = "Dosti Score 2027: " + score + "%\nScreenshot lo!";
    } else {
        script.prompt.text = "Ab apne bestie ko bhejo!\nTap = dobara try";
    }
}

[0, 1].forEach(function (i) {
    var e = script.createEvent("MouthOpenedEvent");
    e.faceIndex = i;
    e.bind(function () { start(i); });
});

script.createEvent("TapEvent").bind(function () {
    if (!state[0].spin && !state[1].spin) reset();
});

script.createEvent("UpdateEvent").bind(function () {
    state.forEach(function (s, i) {
        if (!s.spin) return;
        s.time += getDeltaTime();
        if (s.time >= SPIN_TIME) return finish(i);
        if (s.time >= s.next) {
            s.next += STEP;
            show(i, script.results[s.frame++ % script.results.length]);
        }
    });
});

reset();
