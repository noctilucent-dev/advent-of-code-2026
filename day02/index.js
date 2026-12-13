const { DEBUG, log, getRaw, toTrimmedLines } = require('../util');

let raw = getRaw();
if (DEBUG) {
    raw = `roygbvroygbvroygbv`;
}

const order = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
};

function getDist(c, i, dist) {
    const target = order[c];
    log(`Instr: ${c}, Current: ${i}, target: ${target}`);
    if (target === i) {
        log(`Same, adding 6`);
        dist += 6;
    } else if (target > i) {
        log(`Forward ${target - i}`);
        dist += target - i;
    } else {
        log(`Cycle, ${6 - i + target}`);
        dist += (6 - i) + target;
    }
    log(`Distance: ${dist}`);
    i = target;
    return { i, dist };
}

function part1(instr) {
    let i = 0;
    let dist = 0;

    instr.split('').forEach(c => {
        ({ i, dist } = getDist(c, i, dist));
    });

    return dist;
}

function part2(instr) {
    instr = instr.split('').sort((a, b) => {
        a = order[a];
        b = order[b];
        a = (6 - a) % 6;
        b = (6 - b) % 6;
        return a - b;
    });
    log(instr.join(''));

    let i = 0;
    let dist = 0;

    instr.forEach(c => {
        ({ i, dist } = getDist(c, i, dist));
    });

    return dist;
}

console.log(part1(raw.trim()));
console.log(part2(raw.trim()));