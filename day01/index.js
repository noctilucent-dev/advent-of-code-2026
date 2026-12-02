const { DEBUG, log, getRaw, toTrimmedLines } = require('../util');

let raw = getRaw();
if (DEBUG) {
    raw = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
}

function part1(lines) {
    const ids = lines.map(Number);
    const counts = {};
    ids.forEach(n => {
        if (!counts[n]) {
            counts[n] = 1;
        } else {
            counts[n]++;
        }
    });

    const mostCommon = Object.keys(counts)
        .sort((a, b) => counts[b] - counts[a])
        .slice(0, 3);
    log(mostCommon);

    return mostCommon.reduce((p,c) => p*c, 1);
}

function part2(lines) {
    const ids = lines.map(Number);
    const counts = {};

    ids.forEach(n => {
        if (!counts[n]) {
            counts[n] = 1;
        } else {
            counts[n]++;
        }
    });

    const leastCommon = Object.keys(counts)
        .sort((a, b) => counts[a] - counts[b])
        .slice(0, 3);
    log(leastCommon);

    return leastCommon.reduce((p,c) => p*c, 1);
}


const lines = toTrimmedLines(raw);

console.log(part1(lines));
console.log(part2(lines));