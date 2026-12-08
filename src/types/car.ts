export interface Car {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: number;
  engine: string;
  features: string[];
  rentalPrice: number;
  rentalCompany: string;
  location: {
    country: string;
    city: string;
    address: string;
  };
  rentalConditions: string[];
  mileage: number;
}

export interface CarFilters {
  brand?: string;
  price?: number;
  mileageFrom?: number;
  mileageTo?: number;
  page?: number;
  limit?: number;
}

export interface BookingRequest {
  name: string;
  email: string;
  comment: string;
}
