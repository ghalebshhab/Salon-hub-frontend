import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "../shared/components/ErrorBoundary.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
import { ToastContainer } from "react-toastify";
import AuthProvider from "../features/auth/providers/AuthProvider.jsx";
import LogoLoaderHost from "../shared/components/LogoLoaderHost.jsx";
import { releaseBootHold } from "../shared/loading/pageLoadingStore.js";
import ConfirmHost from "../shared/components/ConfirmHost.jsx";
import I18nProvider from "../shared/i18n/I18nProvider.jsx";
import t from "../shared/i18n/t.js";

function App() {
  // The logo shows from the first paint. Pages that load data hold it;
  // this releases the hold for the first render of the app itself.
  useEffect(() => {
    releaseBootHold();
  }, []);

  return (
    <I18nProvider>
      <AuthProvider>
        <ErrorBoundary fullScreen>
          <BrowserRouter>
            <AppRoutes />
            <LogoLoaderHost />
            <ConfirmHost />

            <ToastContainer
              position="bottom-right"
              aria-label={t("Notifications Alt+T")}
              rtl={document.documentElement.dir === "rtl"}
              autoClose={3600}
              hideProgressBar={true}
              newestOnTop={false}
              closeOnClick
              pauseOnHover
              draggable
              limit={4}
              theme="dark"
              toastClassName="salon-toast-shell"
              bodyClassName="salon-toast-body"
            />
          </BrowserRouter>
        </ErrorBoundary>
      </AuthProvider>
    </I18nProvider>
  );
}

export default App;
