import useQuery from "../../../shared/hooks/useQuery.js";
import { requireData } from "../../../shared/api/response.js";
import { useCallback } from "react";

import { showErrorToast } from "../../../shared/notifications/toast.jsx";
import { getAllSalonsApi } from "../api/salonApi.js";

/*
 * Loads the active salons. Set `toastErrors: false` when the page shows the
 * error inline (the public home page does this, so a guest does not get a red
 * toast on the first screen).
 */
export default function useSalonShowcase({ toastErrors = true } = {}) {
  const getImages = (salon) => {
    return salon?.Images || salon?.images || [];
  };

  const formatTime = (time) => {
    if (!time) return "—";
    return time.toString().slice(0, 5);
  };

  const loader = useCallback(
    async (signal) => requireData(await getAllSalonsApi({ signal })) || [],
    [],
  );
  const {
    data: salons,
    loading,
    error,
    refetch,
  } = useQuery(loader, {
    initialData: [],
    onError: toastErrors ? showErrorToast : undefined,
  });

  return { getImages, formatTime, salons, loading, error, refetch };
}
