export default defineBackground(() => {
  let updateTimeout: ReturnType<typeof setTimeout> | null = null;

  function scheduleUpdate(): void {
    if (updateTimeout) {
      clearTimeout(updateTimeout);
    }
    updateTimeout = setTimeout(handleUpdate, 150);
  }

  // Wrapper to explicitly ignore returned promise for event listeners
  function handleUpdate(): void {
    void updateTabCounts();
  }

  async function updateTabCounts(): Promise<void> {
    try {
      const tabs = await browser.tabs.query({});

      const windowCounts: Record<number, number> = {};
      const windowTabs: Record<number, number[]> = {};

      for (const tab of tabs) {
        if (tab.windowId === undefined || tab.id === undefined) continue;

        const winId = tab.windowId;
        windowCounts[winId] = (windowCounts[winId] || 0) + 1;

        windowTabs[winId] ??= [];
        windowTabs[winId].push(tab.id);
      }

      const updatePromises: Promise<void>[] = [];

      for (const winIdStr in windowCounts) {
        const winId = Number(winIdStr);
        const count = windowCounts[winId];
        const tabsInWindow = windowTabs[winId];

        if (count === undefined || !tabsInWindow) continue;

        const countStr = count.toString();

        for (const tabId of tabsInWindow) {
          updatePromises.push(
            browser.action.setBadgeText({
              tabId: tabId,
              text: countStr,
            })
          );
        }
      }

      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Failed to update tab counts:', error);
    }
  }

  // Set badge background color
  void browser.action.setBadgeBackgroundColor({ color: '#3b82f6' });

  // Initial calculation with explicit 'void'
  void updateTabCounts();

  // Event listeners using handleUpdate wrapper
  browser.runtime.onInstalled.addListener(handleUpdate);
  browser.runtime.onStartup.addListener(handleUpdate);

  browser.tabs.onAttached.addListener(scheduleUpdate);
  browser.tabs.onCreated.addListener(scheduleUpdate);
  browser.tabs.onDetached.addListener(scheduleUpdate);
  browser.tabs.onRemoved.addListener(scheduleUpdate);

  browser.tabs.onUpdated.addListener((_tabId, changeInfo) => {
    if (changeInfo.status === 'complete' || changeInfo.pinned !== undefined) {
      scheduleUpdate();
    }
  });
});