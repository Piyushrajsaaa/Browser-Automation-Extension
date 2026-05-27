let workflowSteps = [];

// Listen for messages from the content script (saved steps)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "save_step") {
    workflowSteps.push(request.step);
    console.log("Step saved in background:", request.step);
  } else if (request.type === "get_workflow") {
    sendResponse({ steps: workflowSteps });
  }
});
