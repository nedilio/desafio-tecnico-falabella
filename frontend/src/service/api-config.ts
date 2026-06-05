import { DEFAULT_API_URL } from "../constants/constants";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL?.trim() || DEFAULT_API_URL;
