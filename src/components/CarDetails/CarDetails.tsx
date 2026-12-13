import {
  FiCalendar,
  FiCheckCircle,
  FiMapPin,
  FiSettings,
} from "react-icons/fi";
import { BsFuelPump } from "react-icons/bs";
import { IoCarSportOutline } from "react-icons/io5";
import { PiRoadHorizon } from "react-icons/pi";
import { Car } from "@/types/car";
import css from "./CarDetails.module.css";

interface CarDetailsProps {
  car: Car;
}

export default function CarDetails({ car }: CarDetailsProps) {
  const article = car.img.split("/").pop()?.split("-")[0];

  return (
    <article className={css.card}>
      <div className={css.header}>
        <div className={css.titleRow}>
          <h1 className={css.title}>
            {car.brand} {car.model}, {car.year}
          </h1>
          <span className={css.article}>Article: {article}</span>
        </div>
        <p className={css.location}>
          <FiMapPin size={16} />
          {car.location.city}, {car.location.country}
        </p>
        <p className={css.price}>${car.rentalPrice}</p>
        <p className={css.description}>{car.description}</p>
      </div>

      <div className={css.info}>
        <section className={css.block}>
          <h2 className={css.blockTitle}>Rental Conditions:</h2>
          <ul className={css.list}>
            {car.rentalConditions.map((condition) => (
              <li key={condition} className={css.item}>
                <FiCheckCircle size={16} />
                {condition}
              </li>
            ))}
          </ul>
        </section>

        <section className={css.block}>
          <h2 className={css.blockTitle}>Car Specifications:</h2>
          <ul className={css.list}>
            <li className={css.item}>
              <FiCalendar size={16} />
              Year: {car.year}
            </li>
            <li className={css.item}>
              <IoCarSportOutline size={16} />
              Type: {car.type}
            </li>
            <li className={css.item}>
              <BsFuelPump size={16} />
              Fuel Consumption: {car.fuelConsumption}
            </li>
            <li className={css.item}>
              <FiSettings size={16} />
              Engine: {car.engine}
            </li>
            <li className={css.item}>
              <PiRoadHorizon size={16} />
              Mileage: {car.mileage} km
            </li>
          </ul>
        </section>

        <section className={css.block}>
          <h2 className={css.blockTitle}>Features</h2>
          <ul className={css.list}>
            {car.features.map((feature) => (
              <li key={feature} className={css.item}>
                <FiCheckCircle size={16} />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
