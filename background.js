// Listen for the user clicking the extension icon
chrome.action.onClicked.addListener((tab) => {
  // Create a new tab pointing to Google
  chrome.tabs.create({ url: 'https://www.google.com' });
});