import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import CarDetails from "@/components/CarDetails/CarDetails";
import BookingForm from "@/components/BookingForm/BookingForm";
import { getCarById } from "@/services/cars";
import css from "./page.module.css";

interface CarPageProps {
  params: Promise<{ carId: string }>;
}

export async function generateMetadata({
  params,
}: CarPageProps): Promise<Metadata> {
  const { carId } = await params;
  const car = await getCarById(carId).catch(() => null);

  if (!car) {
    return { title: "RentalCar — Car not found" };
  }

  return {
    title: `RentalCar — ${car.brand} ${car.model}, ${car.year}`,
    description: car.description,
  };
}

export default async function CarPage({ params }: CarPageProps) {
  const { carId } = await params;
  const car = await getCarById(carId).catch(() => null);

  if (!car) {
    notFound();
  }

  return (
    <main className={css.section}>
      <div className={css.leftColumn}>
        <div className={css.imageWrapper}>
          <Image
            src={car.img}
            alt={`${car.brand} ${car.model}`}
            fill
            sizes="640px"
            loading="eager"
            className={css.image}
          />
        </div>
        <BookingForm carId={car.id} />
      </div>
      <CarDetails car={car} />
    </main>
  );
}
