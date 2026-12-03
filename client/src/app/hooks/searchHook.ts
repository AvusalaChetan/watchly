import {useQuery} from "@tanstack/react-query";
import {api} from "../../config/axiosInstance";
import type {Video} from "../../feature/videos/types/video.types";
import { useState } from "react";
import { useDebounce } from "./deBounceHook";

type SearchResponse = {
  result: Video[];
};

export const useSearch = () => {
   const [searchVal, setSearchVal] = useState<string>('')
  const debounceVal =  useDebounce(searchVal)
  const {data, isLoading, error} = useQuery({
    queryKey: ["search", debounceVal],
    queryFn: async () => {
      const res = await api.get<{data: SearchResponse}>("/videos/search", {
        params: {search: debounceVal},
      });
      return res.data.data;
    },
    enabled: !!debounceVal?.trim(),
  });

  return {data, isLoading, error,searchVal, setSearchVal};
};
