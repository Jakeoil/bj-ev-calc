/***
 * Contains the python interface guts
 *
 **/

/***
 * Javascript initialization of the python library
 *
 * All imports are loaded.
 */
const pyReady = (async () => {
    const py = await loadPyodide();
    console.log("Loaded, pyodide");
    // 1. Install matplotlib with micropip
    await py.loadPackage("micropip");
    await py.runPythonAsync(`
      import micropip
      await micropip.install("matplotlib")
    `);
    console.log("matplotlib imported and installed into context");

    // Fetch your Python file and place it into Pyodide's in-memory FS
    console.log("import utils.py");
    const utils_src = await (await fetch("python/utils.py")).text();
    py.FS.writeFile("utils.py", utils_src);

    const best_move_src = await (await fetch("python/best_move.py")).text();
    py.FS.writeFile("best_move.py", best_move_src);
    console.log("import best_move");
    const src = await (await fetch("python/app.py")).text();
    py.FS.writeFile("app.py", src);
    console.log("import app");
    return py;
})();
/*
// Hook up button click
document.getElementById("run").onclick = async () => {
    const out = document.getElementById("out");
    out.textContent = "Running…";
    console.log("Run for evaluate_hand clicked");
    try {
        const py = await pyReady;
        const cards = document
            .getElementById("cards")
            .value.split(",")
            .map((s) => parseInt(s.trim(), 10))
            .filter((n) => !isNaN(n));
        console.log("cards:", cards);
        const code = `
from utils import DECK
from app import evaluate_hand
evaluate_hand(${JSON.stringify(cards)})
`;
        console.log("code:", code);
        const res = await py.runPythonAsync(
            code
            //`evaluate_hand(${JSON.stringify(cards)})`
        );
        out.textContent = String(res);
        console.log(out.textContent);
    } catch (err) {
        out.textContent = "Error: " + (err?.message || err);
        console.log(err);
    }
    console.log("Exiting onclick");
};
*/
function best_move(opts) {
    const code = `
    from utils import DECK
    from app import evaluate_hand
    best_move_json(opts.data)})
`;
}

function submitCalc(opts) {
    console.log("submitCalc");
    return new Promise((resolve, reject) => {
        // wrap timeout if requested
        let timer;
        if (opts.timeout) {
            timer = setTimeout(() => {
                const err = new Error("Request timed out");
                opts.error && opts.error(err);
                reject(err);
            }, opts.timeout);
        }
        // call your own async logic here
        bestMove(opts.data)
            .then((result) => {
                if (timer) clearTimeout(timer);
                opts.success && opts.success(result);
                resolve(result);
            })
            .catch((err) => {
                if (timer) clearTimeout(timer);
                opts.error && opts.error(err);
                reject(err);
            });
    });
}
