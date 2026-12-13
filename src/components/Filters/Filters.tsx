"use client";

import { useState } from "react";
import Select from "@/components/Select/Select";
import { CarFilters } from "@/types/car";
import css from "./Filters.module.css";

interface FiltersProps {
  brands: string[];
  prices: string[];
  onSearch: (filters: CarFilters) => void;
  onReset: () => void;
}

const digitsOnly = (value: string) => value.replace(/\D/g, "");
const toNumber = (value: string) => (value ? Number(value) : undefined);

export default function Filters({
  brands,
  prices,
  onSearch,
  onReset,
}: FiltersProps) {
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch({
      brand: brand || undefined,
      price: toNumber(price),
      minMileage: toNumber(minMileage),
      maxMileage: toNumber(maxMileage),
    });
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <Select
        label="Car brand"
        placeholder="Choose a brand"
        options={brands}
        value={brand}
        onChange={setBrand}
      />

      <Select
        label="Price / 1 hour"
        placeholder="Choose a price"
        options={prices}
        value={price}
        onChange={setPrice}
        formatValue={(value) => `To $${value}`}
      />

      <div className={css.mileage}>
        <span className={css.label}>Car mileage / km</span>
        <div className={css.inputs}>
          <label className={css.inputWrap}>
            <span className={css.prefix}>From</span>
            <input
              className={css.input}
              type="text"
              inputMode="numeric"
              value={minMileage}
              onChange={(e) => setMinMileage(digitsOnly(e.target.value))}
            />
          </label>
          <label className={css.inputWrap}>
            <span className={css.prefix}>To</span>
            <input
              className={css.input}
              type="text"
              inputMode="numeric"
              value={maxMileage}
              onChange={(e) => setMaxMileage(digitsOnly(e.target.value))}
            />
          </label>
        </div>
      </div>

      <div className={css.actions}>
        <button type="submit" className={css.button}>
          Search
        </button>
        <button type="button" className={css.clearButton} onClick={onReset}>
          Clear filters
        </button>
      </div>
    </form>
  );
}
