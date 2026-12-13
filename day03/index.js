const { DEBUG, log, getRaw, toTrimmedLines } = require('../util');

let raw = getRaw();
if (DEBUG) {
    raw = `#######
#######
#######
#######
#######
#######
#######`;
}

function part1(lines) {
    const g = lines.map(l => l.split(''));
    log (g);

    let squares = 0;
    const width = g[0].length;
    const height = g.length;
    // find all potential top-left corners
    for(let y=0; y<height-1; y++) {
        for(let x=0; x<width-1; x++) {
            log(`Checking [${x},${y}] (${g[y][x]})`);
            if (g[y][x] !== '#') continue;

            // Look for top-right
            for (let x2 = x+1; x2<width && (y + x2 - x) < height; x2++) {
                if (g[y][x2] !== '#') continue;
                // log(`Found top-right: [${x2},${y}]`);
                const y2 = y + x2 - x;

                // check bottom-right
                if (g[y2][x2] !== '#') continue;
                // check bottom-left
                if (g[y2][x] !== '#') continue;
                log (`Found square: ([${x},${y}],[${x2},${y}],[${x},${y2}],[${x2},${y2}])`);
                squares++;
            }
        }
    }
    return squares;
}

function part2(lines) {
    const g = lines.map(l => l.split(''));
    log (g);

    let squares = 0;
    const width = g[0].length;
    const height = g.length;
    // find all potential top-left corners
    for(let y=0; y<height-1; y++) {
        for(let x=0; x<width-1; x++) {
            log(`Checking [${x},${y}] (${g[y][x]})`);
            if (g[y][x] !== '#') continue;

            // Look for top-right
            for (let y2 = y; y2<height; y2++) {
                for (let x2 = x+1; x2<width; x2++) {
                    if (g[y2][x2] !== '#') continue;
                    // log(`Found top-right: [${x2},${y}]`);

                    const dx = x2 - x;
                    const dy = y2 - y;
                    const inBounds = ([x,y]) => x >= 0 && x < width && y >= 0 && y < height;
                    const bottomRight = [x2-dy,y2+dx];
                    const bottomLeft = [x-dy,y+dx];
                    if (!inBounds(bottomRight)) continue;
                    if (!inBounds(bottomLeft)) continue;

                    // check bottom-right
                    if (g[bottomRight[1]][bottomRight[0]] !== '#') continue;
                    // check bottom-left
                    if (g[bottomLeft[1]][bottomLeft[0]] !== '#') continue;
                    
                    log (`Found square: ([${x},${y}],[${x2},${y}],[${x},${y2}],[${x2},${y2}])`);
                    squares++;
                }
            }
        }
    }
    return squares;
}

const lines = toTrimmedLines(raw);

console.log(part1(lines));
console.log(part2(lines));