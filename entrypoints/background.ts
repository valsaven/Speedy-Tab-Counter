export default defineBackground(() => {
  let updateTimeout: ReturnType<typeof setTimeout> | null = null;
  // Last known tab count per window; badges are repainted only when it changes.
  const lastCounts = new Map<number, number>();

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

      const windowCounts = new Map<number, number>();
      const windowTabs = new Map<number, number[]>();

      for (const tab of tabs) {
        if (tab.windowId === undefined || tab.id === undefined) continue;

        const winId = tab.windowId;
        windowCounts.set(winId, (windowCounts.get(winId) || 0) + 1);

        let list = windowTabs.get(winId);
        if (!list) {
          list = [];
          windowTabs.set(winId, list);
        }
        list.push(tab.id);
      }

      const updatePromises: Promise<void>[] = [];

      for (const [winId, count] of windowCounts) {
        if (lastCounts.get(winId) === count) continue;
        lastCounts.set(winId, count);

        const countStr = count.toString();
        for (const tabId of windowTabs.get(winId) || []) {
          updatePromises.push(
            browser.action.setBadgeText({
              tabId: tabId,
              text: countStr,
            })
          );
        }
      }

      // Forget windows that no longer have tabs.
      for (const winId of lastCounts.keys()) {
        if (!windowCounts.has(winId)) lastCounts.delete(winId);
      }

      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Failed to update tab counts:', error);
    }
  }

  // Set badge background color (dark blue: white text needs high contrast).
  void browser.action.setBadgeBackgroundColor({ color: '#1d4ed8' });
  // White text reads better on the blue badge than the default black.
  // Firefox may lack setBadgeTextColor; guard so the rest still runs.
  if ('setBadgeTextColor' in browser.action) {
    void browser.action.setBadgeTextColor({ color: '#ffffff' });
  }

  // Initial calculation with explicit 'void'
  void updateTabCounts();

  // Event listeners using handleUpdate wrapper
  browser.runtime.onInstalled.addListener(handleUpdate);
  browser.runtime.onStartup.addListener(handleUpdate);

  // Only events that change tab counts matter; onUpdated (navigation,
  // pinning) never changes them, so it is intentionally not listened to.
  browser.tabs.onAttached.addListener(scheduleUpdate);
  browser.tabs.onCreated.addListener(scheduleUpdate);
  browser.tabs.onDetached.addListener(scheduleUpdate);
  browser.tabs.onRemoved.addListener(scheduleUpdate);
});
