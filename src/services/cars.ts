import { BookingRequest, CarFilters } from "@/types/car";
import api from "./api";

export const getCars = async () => {
  const response = await api.get("/cars");
  return response.data;
};

export const getFilters = async (params: CarFilters) => {
  const response = await api.get("/cars/filters", { params });
  return response.data;
};

export const getCarById = async (id: string) => {
  const response = await api.get(`/cars/${id}`);
  return response.data;
};

export const postBooking = async (id: string, booking: BookingRequest) => {
  const response = await api.post(`/cars/${id}/booking-requests`, { booking });
  return response.data;
};
