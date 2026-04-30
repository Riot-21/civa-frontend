import type { Bus, BusesResponse } from "../interfaces/buses-response.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getBuses = async (page: number): Promise<BusesResponse> => {
    const response = await fetch(`${BASE_URL}/bus?page=${page}`);
    if(!response.ok){
        throw new Error('Error al obtener los buses');
    }
    return response.json();
}

export const getBusById = async (id: number): Promise<Bus> => {
    const response = await fetch(`${BASE_URL}/bus/${id}`);
    if(!response.ok){
        throw new Error('Error al obtener el bus');
    }
    return response.json();
}