import {
  SHOES_DATA,
  filterShoes,
  getDealsOfTheDay,
  getFeaturedShoes,
  getShoeById,
} from "@/data/shoes";
import type { Shoe, ShoeFilter } from "@/types";
import { useQuery } from "@tanstack/react-query";

export function useShoes(filter?: ShoeFilter) {
  return useQuery<Shoe[]>({
    queryKey: ["shoes", filter],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      if (filter) return filterShoes(filter);
      return SHOES_DATA;
    },
  });
}

export function useShoe(id: string | undefined) {
  return useQuery<Shoe | undefined>({
    queryKey: ["shoe", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 100));
      return id ? getShoeById(id) : undefined;
    },
    enabled: !!id,
  });
}

export function useFeaturedShoes() {
  return useQuery<Shoe[]>({
    queryKey: ["shoes", "featured"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 100));
      return getFeaturedShoes();
    },
  });
}

export function useDealsOfTheDay() {
  return useQuery<Shoe[]>({
    queryKey: ["shoes", "deals"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 100));
      return getDealsOfTheDay();
    },
  });
}
