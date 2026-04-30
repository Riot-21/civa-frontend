import { useEffect, useState } from "react";
import type { BusesResponse } from "../interfaces/buses-response.interface";
import { getBuses } from "../api/busApi";

export const useBuses = () => {
  const [buses, setBuses] = useState<BusesResponse>({} as BusesResponse);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const fetchBuses = async () => {
    try {
      setLoading(true);
      const data = await getBuses(page - 1);
      setBuses(data);
    } catch (err) {
      setError("Error al cargar buses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses();
  }, [page]);

  return {
    buses,
    loading,
    error,
    page,
    setPage,
    refetch: fetchBuses,
  };
};
