chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: "makkidesk-route", title: "Send selection to MakkiDesk AI", contexts: ["selection"] });
  if (chrome.sidePanel && chrome.sidePanel.setPanelBehavior) {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: false }).catch(() => {});
  }
});
chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId !== "makkidesk-route" || !info.selectionText) return;
  await chrome.storage.local.set({ pendingPrompt: info.selectionText });
  const win = await chrome.windows.getCurrent();
  if (chrome.sidePanel) chrome.sidePanel.open({ windowId: win.id }).catch(() => {});
});
chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "open-side-panel") return;
  const win = await chrome.windows.getCurrent();
  if (chrome.sidePanel) chrome.sidePanel.open({ windowId: win.id }).catch(() => {});
});
