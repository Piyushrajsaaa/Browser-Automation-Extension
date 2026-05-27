let isRecording = false;
let isPaused = false;
let stopExecution = false;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "start_recording") {
    isRecording = true;
    alert("Recording started.");
  } else if (request.action === "stop_recording") {
    isRecording = false;
    alert("Recording stopped.");
  } else if (request.action === "pause_workflow") {
    isPaused = true; // Human in the loop triggered
  } else if (request.action === "resume_workflow") {
    isPaused = false; // Automation takes back over
  } else if (request.action === "replay_workflow") {
    isPaused = false;
    stopExecution = false;
    replayWorkflow(request.data);
  }
});

// --- RECORDING LOGIC ---
document.addEventListener("click", (event) => {
  if (!isRecording) return;
  let selector = getCssSelector(event.target);
  chrome.runtime.sendMessage({
    type: "save_step",
    step: { action: "click", selector: selector },
  });
});

document.addEventListener("change", (event) => {
  if (!isRecording) return;
  let selector = getCssSelector(event.target);
  // We save a "dataKey" based on the element's name or ID to map it to our JSON data later
  let dataKey = event.target.name || event.target.id || "unknown";

  chrome.runtime.sendMessage({
    type: "save_step",
    step: { action: "type", selector: selector, dataKey: dataKey },
  });
});

// --- ADVANCED REPLAY ENGINE ---
// A helper function to create real delays
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function replayWorkflow(injectedData) {
  chrome.runtime.sendMessage({ type: "get_workflow" }, async (response) => {
    let steps = response.steps;
    if (!steps || steps.length === 0) {
      alert("No steps recorded!");
      return;
    }

    for (let i = 0; i < steps.length; i++) {
      let step = steps[i];

      // 1. Human-in-the-Loop Check: Wait here infinitely if paused
      while (isPaused) {
        await sleep(500);
      }
      if (stopExecution) break;

      // 2. Smart Wait: Wait for element to appear (up to 5 seconds)
      let element = await waitForElement(step.selector, 5000);

      if (!element) {
        console.warn(`Skipping step: Element not found -> ${step.selector}`);
        continue;
￼
      }

      // 3. Execute Action
      if (step.action === "click") {
        element.click();
        element.style.border = "2px solid green";
      } else if (step.action === "type") {
        // Dynamic Data Injection check
        // If our JSON data has a key matching this input, use the JSON data. Otherwise, use placeholder.
        let textToType = injectedData[step.dataKey]
          ? injectedData[step.dataKey]
          : "Dynamic Data Missing";
        element.value = textToType;
        element.style.border = "2px solid green";
        // Trigger events so the website knows we typed
        element.dispatchEvent(new Event("input", { bubbles: true }));
        element.dispatchEvent(new Event("change", { bubbles: true }));
      }

      // Wait 1.5 seconds before the next step to mimic human speed
      await sleep(1500);
    }
    alert("Workflow Complete!");
  });
}

// Helper: Waits for an element to exist in the DOM
async function waitForElement(selector, timeout) {
  let timeElapsed = 0;
  while (timeElapsed < timeout) {
    let el = document.querySelector(selector);
    if (el) return el;
    await sleep(500);
    timeElapsed += 500;
  }
  return null;
}

// Helper: Generates CSS Path
function getCssSelector(el) {
  if (el.id) return "#" + el.id;
  if (el.className)
    return el.tagName.toLowerCase() + "." + el.className.split(" ").join(".");
  return el.tagName.toLowerCase();
}
