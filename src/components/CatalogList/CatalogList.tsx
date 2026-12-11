"use client";
import { getCars } from "@/services/cars";
import { useInfiniteQuery } from "@tanstack/react-query";
import css from "./CatalogList.module.css";
import CarCard from "../CarCard/CarCard";
export default function CatalogList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["cars"],
    queryFn: ({ pageParam }) => getCars({ page: pageParam, perPage: 12 }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];
  if (isLoading) return <p className={css.message}>Loading...</p>;
  if (isError) return <p className={css.message}>Something went wrong</p>;
  return (
    <>
      <ul className={css.list}>
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </ul>
      {hasNextPage && (
        <button
          type="button"
          className={css.loadMore}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </button>
      )}
    </>
  );
}
