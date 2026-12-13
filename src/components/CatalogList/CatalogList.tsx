"use client";

import { useState } from "react";
import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import CarCard from "@/components/CarCard/CarCard";
import Filters from "@/components/Filters/Filters";
import LoadingOverlay from "@/components/LoadingOverlay/LoadingOverlay";
import NoCarsFound from "@/components/NoCarsFound/NoCarsFound";
import { getCars, getFilters } from "@/services/cars";
import { CarFilters } from "@/types/car";
import css from "./CatalogList.module.css";

export default function CatalogList() {
  const [filters, setFilters] = useState<CarFilters>({});
  const [filtersKey, setFiltersKey] = useState(0);

  const { data: filtersData } = useQuery({
    queryKey: ["filters"],
    queryFn: getFilters,
  });

  const { data, fetchNextPage, hasNextPage, isFetching, isError } =
    useInfiniteQuery({
      queryKey: ["cars", filters],
      queryFn: ({ pageParam }) =>
        getCars({ ...filters, page: pageParam, perPage: 12 }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
      placeholderData: keepPreviousData,
    });

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];

  const brands = filtersData?.brands ?? [];
  const prices = filtersData
    ? Array.from(
        {
          length:
            Math.floor((filtersData.price.max - filtersData.price.min) / 10) +
            1,
        },
        (_, i) => String(filtersData.price.min + i * 10),
      )
    : [];

  const handleReset = () => {
    setFilters({});
    setFiltersKey((prev) => prev + 1);
  };

  const isEmpty = !isFetching && !isError && cars.length === 0;

  return (
    <>
      <Filters
        key={filtersKey}
        brands={brands}
        prices={prices}
        onSearch={setFilters}
        onReset={handleReset}
      />

      {isError && <p className={css.message}>Something went wrong</p>}

      {isEmpty ? (
        <NoCarsFound onReset={handleReset} />
      ) : (
        <div className={css.content}>
          <ul className={css.list}>
            {cars.map((car, index) => (
              <CarCard key={car.id} car={car} isAboveFold={index < 4} />
            ))}
          </ul>

          {hasNextPage && (
            <button
              type="button"
              className={css.loadMore}
              onClick={() => fetchNextPage()}
              disabled={isFetching}
            >
              Load more
            </button>
          )}

          {isFetching && <LoadingOverlay />}
        </div>
      )}
    </>
  );
}
