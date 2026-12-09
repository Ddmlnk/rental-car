import {
  BookingRequest,
  Car,
  CarsParams,
  CarsResponse,
  FiltersResponse,
} from "@/types/car";
import api from "./api";

export const getCars = async (params: CarsParams) => {
  const response = await api.get<CarsResponse>("/cars", { params });
  return response.data;
};

export const getFilters = async () => {
  const response = await api.get<FiltersResponse>("/cars/filters");
  return response.data;
};

export const getCarById = async (id: string) => {
  const response = await api.get<Car>(`/cars/${id}`);
  return response.data;
};

export const postBooking = async (id: string, booking: BookingRequest) => {
  const response = await api.post(`/cars/${id}/booking-requests`, booking);
  return response.data;
};
