export type VehicleCondition = "New" | "Used";

export type BodyType =
  | "SUV"
  | "Sedan"
  | "Hatchback"
  | "Coupe"
  | "Pickup"
  | "Wagon";

export type Transmission = "Automatic" | "Manual";

export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric";

export interface Vehicle {
  id: string;
  slug: string;
  make: string;
  model: string;
  variant: string;
  year: number;
  price: number;
  condition: VehicleCondition;
  bodyType: BodyType;
  transmission: Transmission;
  fuelType: FuelType;
  mileage: number;
  engine: string;
  horsepower: number;
  drivetrain: string;
  fuelEconomy: string;
  seats: number;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
}
