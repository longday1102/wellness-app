import { useState, useEffect, useCallback } from "react";
import { Reflection, EnergyAssessment } from "../types";
import * as api from "../services/apiService";
import { showToast } from "../utils/toast";

export function useReflections(userId: number, date: string) {
  const [reflection, setReflection] = useState<Reflection | null>(null);
  const [energy, setEnergy] = useState<EnergyAssessment | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [fetchedReflection, fetchedEnergy] = await Promise.all([
        api.getReflectionForDate(userId, date),
        api.getEnergyForDate(userId, date)
      ]);
      setReflection(fetchedReflection);
      setEnergy(fetchedEnergy);
    } catch (error) {
      console.error("Failed to fetch daily data:", error);
      showToast.error("Could not load daily reflection data.");
    } finally {
      setLoading(false);
    }
  }, [userId, date]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateReflection = async (updates: Partial<Pick<Reflection, "energyRating" | "reflectionText">>) => {

    if (Object.keys(updates).length === 0) return;

    try {
      const dataToSave = {
        date,
        energyRating: updates.energyRating ?? reflection?.energyRating ?? 5,
        reflectionText: updates.reflectionText ?? reflection?.reflectionText ?? "",
      };

      const updated = await api.upsertReflection(userId, dataToSave);
      setReflection(updated);
    } catch (error) {
      console.error("Failed to update reflection:", error);
      showToast.error("Could not save reflection.");
    }
  };

  const updateEnergy = async (energyLevel: number) => {
    try {
      const updated = await api.upsertEnergy(userId, { date, energyLevel });
      setEnergy(updated);
      showToast.success("Energy level saved!");
    } catch (error) {
      console.error("Failed to update energy:", error);
      showToast.error("Could not save energy level.");
    }
  };

  return {
    reflection,
    energy,
    loading,
    updateReflection,
    updateEnergy,
  };
}