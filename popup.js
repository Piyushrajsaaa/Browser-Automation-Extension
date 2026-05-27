function updateStatus(text) {
  document.getElementById("status").innerText = "Status: " + text;
}

function sendMessageToContentScript(message) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) chrome.tabs.sendMessage(tabs[0].id, message);
  });
}

document.getElementById("btn-record").addEventListener("click", () => {
  updateStatus("Recording...");
  sendMessageToContentScript({ action: "start_recording" });
});

document.getElementById("btn-stop").addEventListener("click", () => {
  updateStatus("Idle");
  sendMessageToContentScript({ action: "stop_recording" });
});

document.getElementById("btn-replay").addEventListener("click", () => {
  updateStatus("Running...");
  // Grab the data from the text box to inject into the workflow
  let rawData = document.getElementById("data-input").value;
  let parsedData = {};
  try {
    parsedData = JSON.parse(rawData)[0]; // Grabbing the first row of data for now
  } catch (e) {
    alert("Invalid JSON data!");
    return;
  }
  sendMessageToContentScript({ action: "replay_workflow", data: parsedData });
});

document.getElementById("btn-pause").addEventListener("click", () => {
  updateStatus("Paused (Human in Loop)");
  sendMessageToContentScript({ action: "pause_workflow" });
});

document.getElementById("btn-resume").addEventListener("click", () => {
  updateStatus("Running...");
  sendMessageToContentScript({ action: "resume_workflow" });
});
