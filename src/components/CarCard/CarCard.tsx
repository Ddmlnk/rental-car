import { Car } from "@/types/car";
import css from "./CarCard.module.css";
import Image from "next/image";
import Link from "next/link";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <li className={css.card}>
      <div className={css.wrapper}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="244px"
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
      <ul className={css.info}>
        <li>{car.location.city}</li>
        <li>{car.location.country}</li>
        <li>{car.rentalCompany}</li>
        <li>{car.type}</li>
        <li>{car.mileage} km</li>
      </ul>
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
