import { Car } from "@/types/car";
import css from "./CarCard.module.css";
import Image from "next/image";
import Link from "next/link";

interface CarCardProps {
  car: Car;
  isAboveFold?: boolean;
}

export default function CarCard({ car, isAboveFold }: CarCardProps) {
  return (
    <li className={css.card}>
      <div className={css.wrapper}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="244px"
          loading={isAboveFold ? "eager" : "lazy"}
          className={css.image}
        />
      </div>
      <div className={css.titleRow}>
        <h2 className={css.title}>
          {car.brand} <span className={css.accent}>{car.model}</span>,{" "}
          {car.year}
        </h2>
        <p className={css.price}>${car.rentalPrice}</p>
      </div>
      <div className={css.info}>
        <ul className={css.infoRow}>
          <li>{car.location.city}</li>
          <li>{car.location.country}</li>
          <li>{car.rentalCompany}</li>
        </ul>
        <ul className={css.infoRow}>
          <li>{car.type}</li>
          <li>{car.mileage.toLocaleString("uk-UA")} km</li>
        </ul>
      </div>
      <Link
        href={`/catalog/${car.id}`}
        target="_blank"
        rel="noopener noreferrer"
        className={css.button}
      >
        Read more
      </Link>
    </li>
  );
}
