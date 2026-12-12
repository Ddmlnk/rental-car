"use client";

import { useState } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import CarCard from "@/components/CarCard/CarCard";
import Filters from "@/components/Filters/Filters";
import Loader from "@/components/Loader/Loader";
import { getCars, getFilters } from "@/services/cars";
import { CarFilters } from "@/types/car";
import css from "./CatalogList.module.css";

export default function CatalogList() {
  const [filters, setFilters] = useState<CarFilters>({});

  const { data: filtersData } = useQuery({
    queryKey: ["filters"],
    queryFn: getFilters,
  });

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["cars", filters],
    queryFn: ({ pageParam }) =>
      getCars({ ...filters, page: pageParam, perPage: 12 }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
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

  return (
    <>
      <Filters brands={brands} prices={prices} onSearch={setFilters} />

      {isLoading && <Loader />}
      {isError && <p className={css.message}>Something went wrong</p>}
      {!isLoading && !isError && cars.length === 0 && (
        <p className={css.message}>No cars found</p>
      )}

      <ul className={css.list}>
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </ul>

      {isFetchingNextPage && <Loader />}
      {hasNextPage && !isFetchingNextPage && (
        <button
          type="button"
          className={css.loadMore}
          onClick={() => fetchNextPage()}
        >
          Load more
        </button>
      )}
    </>
  );
}
