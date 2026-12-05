import { lazy } from "react";
import { holdPageLoading, releasePageLoading } from "./pageLoadingStore.js";

/**
 * React.lazy for a page, with the loading logo.
 *
 * React Router changes pages inside a React transition. In a transition,
 * React keeps the old page on screen while the new page's code downloads,
 * so the Suspense fallback does not show. This holds the logo from the
 * start of the download to its end, so the user sees the logo, not a
 * frozen old page.
 *
 * React calls `load` only once per page (on the first visit). Later visits
 * use the downloaded code and need no logo.
 */
export default function lazyPage(load) {
  return lazy(() => {
    let id = null;
    let finished = false;
    // React calls this during a render: change the store after the render.
    queueMicrotask(() => {
      if (!finished) id = holdPageLoading();
    });
    return load().finally(() => {
      finished = true;
      queueMicrotask(() => releasePageLoading(id));
    });
  });
}
