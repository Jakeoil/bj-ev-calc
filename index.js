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
    const utils_src = await (await fetch("python/utils.py")).text();

    const best_move_src = await (await fetch("python/best_move.py")).text();
    const src = await (await fetch("python/app.py")).text();

    py.FS.writeFile("utils.py", utils_src);
    console.log("import utils.py");
    py.FS.writeFile("best_move.py", best_move_src);
    console.log("import best_move");
    py.FS.writeFile("app.py", src);
    console.log("import app");

    // Import (and reimport safely if needed)
    await py.runPythonAsync(`
import importlib, sys
if "app" in sys.modules:
    importlib.reload(sys.modules["app"])
else:
    import app
`);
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
async function best_move(opts) {
    const code = `
    from utils import DECK
    from app import evaluate_hand
    best_move_json(opts.data)})
    `;
    try {
        console.log("code:", code);
        const res = await py.runPythonAsync(code);
        console.log(res);
    } catch (err) {
        console.log(err);
    }
}

function submitCalcOld(opts) {
    console.log("submitCalc");
    return new Promise((resolve, reject) => {
        // wrap timeout if requested
        console.log(JSON.stringify(opts));
        let timer;
        if (opts.timeout) {
            timer = setTimeout(() => {
                const err = new Error("Request timed out");
                opts.error && opts.error(err);
                reject(err);
            }, opts.timeout);
        }
        // call your own async logic here
        console.log("best-move");
        best_move(opts.data)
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
// Assumes you already created pyReady = (async () => { ... return py; })();

function submitCalc(opts) {
    console.log("inside submitCalc", opts, JSON.stringify(opts));
    const { data, success, error, timeout = 30000 } = opts || {};
    let timer;
    console.log(success, error, timeout);
    // Call this later
    const p = (async () => {
        // 1) Wait for Pyodide
        const py = await pyReady;

        // 2) Put JS data into Python as a real object (list/dict)
        const pyParams = py.toPy(data);
        py.globals.set("params", pyParams); // not sure about this. the data is json text

        try {
            // 3) Call your Python function; return its value
            const code = `
    
from app import perfect_mover_wrapper
perfect_mover_wrapper(params)
    `;

            const result = await py.runPythonAsync(code);
            console.log("result!", result);
            console.log(result.toJs());
            return result;
        } finally {
            // Clean up the Proxy
            pyParams.destroy();
        }
    })();

    // 4) Timeout wrapper (reject + call error)
    const withTimeout = new Promise((resolve, reject) => {
        timer = setTimeout(() => {
            const err = new Error("Request timed out");
            error && error(err); // only the error object
            reject(err);
        }, timeout);

        p.then(
            (res) => {
                clearTimeout(timer);
                console.log("success", success);
                console.log("res=", res);
                success && success(res); // only the data
                resolve(res);
            },
            (err) => {
                clearTimeout(timer);
                error && error(err); // only the error
                reject(err);
            }
        );
    });

    // Optional: expose abort() if you want a manual cancel later
    withTimeout.abort = () => {
        clearTimeout(timer);
        const err = new Error("Aborted");
        error && error(err);
    };

    return withTimeout;
}
