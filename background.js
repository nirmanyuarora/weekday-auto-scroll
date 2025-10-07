chrome.action.onClicked.addListener(async (tab) => {
    // Check if we're on the right website
    if (tab.url && tab.url.includes("jobs.weekday.works")) {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
      });
    } else {
      console.log("This extension only works on jobs.weekday.works");
    }
  });
  