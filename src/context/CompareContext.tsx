import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Vehicle } from "../types/vehicle";

interface CompareContextType {
  selectedVehicles: Vehicle[];
  addVehicle: (vehicle: Vehicle) => void;
  removeVehicle: (id: string) => void;
  isSelected: (id: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [selectedVehicles, setSelectedVehicles] = useState<Vehicle[]>(() => {
    try {
      const saved = localStorage.getItem("compareVehicles");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("compareVehicles", JSON.stringify(selectedVehicles));
  }, [selectedVehicles]);

  function addVehicle(vehicle: Vehicle) {
    setSelectedVehicles((current) => {
      if (current.some((item) => item.id === vehicle.id)) return current;
      if (current.length >= 3) return current;
      return [...current, vehicle];
    });
  }

  function removeVehicle(id: string) {
    setSelectedVehicles((current) =>
      current.filter((vehicle) => vehicle.id !== id),
    );
  }

  function isSelected(id: string) {
    return selectedVehicles.some((vehicle) => vehicle.id === id);
  }

  return (
    <CompareContext.Provider
      value={{ selectedVehicles, addVehicle, removeVehicle, isSelected }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);

  if (!context) {
    throw new Error("useCompare must be used within CompareProvider");
  }

  return context;
}
