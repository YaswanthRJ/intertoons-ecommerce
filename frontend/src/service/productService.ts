import axios from 'axios';
import { API_BASE_URL } from '../utils/apiConfig';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export interface FetchProductsParams {
  category?: string;
  sort?: string;
  page?: number;
  limit?: number;
  search?: string;
}

export interface FetchProductsResponse {
  products: any[];
  total: number;
  page: number;
  totalPages: number;
}

export async function fetchCategories(): Promise<string[]> {
  const response = await apiClient.get<string[]>('/categories');
  return response.data;
}

export async function fetchProducts(
  params: FetchProductsParams
): Promise<FetchProductsResponse> {
  const response = await apiClient.get<FetchProductsResponse>('/products', {
    params,
  });
  return response.data;
}