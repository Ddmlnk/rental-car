"use client";

import css from "./Select.module.css";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

interface SelectProps {
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  formatValue?: (value: string) => string;
}

export default function Select({
  label,
  placeholder,
  options,
  value,
  onChange,
  formatValue,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };
  const displayValue = value && formatValue ? formatValue(value) : value;

  return (
    <div className={css.wrapper} ref={wrapperRef}>
      <span className={css.label}>{label}</span>

      <button
        type="button"
        className={css.trigger}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={value ? css.value : css.placeholder}>
          {displayValue || placeholder}
        </span>
        {isOpen ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
      </button>

      {isOpen && (
        <ul className={css.list} role="listbox">
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={option === value}
                className={option === value ? css.optionActive : css.option}
                onClick={() => handleSelect(option)}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
