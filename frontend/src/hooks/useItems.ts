import { useState, useEffect, useCallback } from "react";
import api from "@/lib/api";
import { Item, ApiResponse, PaginationData } from "@/types/item";
import { debounce } from "lodash";

export const useItems = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 0,
  });

  const fetchItems = useCallback(
    async (page: number, searchTerm: string, cat: string) => {
      try {
        setLoading(true);
        const { data } = await api.get<ApiResponse<Item[]>>("/items", {
          params: {
            page,
            search: searchTerm,
            category: cat === "All" ? "" : cat,
            limit: 6,
          },
        });

        if (data.success) {
          setItems(data.data);
          if (data.pagination) {
            setPagination(data.pagination);
          }
          setError(null);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch items");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Debounced search
  const debouncedSearch = useCallback(
    debounce((term: string, cat: string) => {
      fetchItems(1, term, cat);
    }, 300),
    [fetchItems],
  );

  useEffect(() => {
    debouncedSearch(search, category);
    return () => debouncedSearch.cancel();
  }, [search, category, debouncedSearch]);

  const changePage = (newPage: number) => {
    fetchItems(newPage, search, category);
  };

  return {
    items,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    pagination,
    changePage,
  };
};
