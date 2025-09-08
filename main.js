const fs = require('fs');

function decodeJSON(filename) {
    const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
    const n = data.keys.n;
    let roots = [];
    for (let i = 1; i <= n; i++) {
        if (data[i]) {
            const base = parseInt(data[i].base);
            const value = data[i].value;
            const y = parseInt(value, base); // decode y-value
            const x = i; // using index as x-value
            roots.push({ x, y });
        }
    }
    return roots;
}

function findC(points) {
    let C = 0;
    for (let i = 0; i < points.length; i++) {
        let term = points[i].y;
        for (let j = 0; j < points.length; j++) {
            if (i !== j) {
                term *= (0 - points[j].x) / (points[i].x - points[j].x);
            }
        }
        C += term;
    }
    return C;
}

// List of test cases
const testcases = ['testcase1.json', 'testcase2.json'];

testcases.forEach((file, idx) => {
    const roots = decodeJSON(file);
    const constantC = findC(roots);
    console.log(`Testcase ${idx + 1} - Constant C (Secret) = ${constantC}`);
});
