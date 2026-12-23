import { dummyCarData } from "../assets/assets";

// Simulate network delay
const delay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms))

// Get all cars
export const getCars = async () => {
  await delay(1500);

  return dummyCarData;
};