import { Link, useLocation } from "react-router";
import type { BookingData } from "../components/booking/BookingForm";
import { calculateBookingTotal } from "../utils/booking";

interface BookingState {
  bookingData: BookingData;
  total: number;
}

function isValidBookingState(state: unknown): state is BookingState {
  if (typeof state !== "object" || state === null) {
    return false;
  }

  const data = state as Record<string, unknown>;
  const booking = data.bookingData;

  if (typeof booking !== "object" || booking === null) {
    return false;
  }

  const item = booking as Record<string, unknown>;

  const validSession = ["12:00", "16:00", "20:00"].includes(
    String(item.session),
  );

  const validOptions =
  Array.isArray(item.options) &&
  item.options.every(
    (option) =>
      typeof option === "string" &&
      ["popcorn", "drink", "glasses"].includes(option),
  );

  const validDelivery =
    (item.deliveryType === "email" || item.deliveryType === "pickup") &&
    typeof item.email === "string" &&
    (item.deliveryType === "email"
      ? item.email.trim() !== ""
      : item.email === "");

  return (
    validSession &&
    validOptions &&
    typeof item.comment === "string" &&
    validDelivery &&
    typeof data.total === "number" &&
    Number.isFinite(data.total) &&
    data.total ===
      calculateBookingTotal(String(item.session), item.options as string[])
  );
}

export function BookingCompletedPage() {
  const location = useLocation();

  if (!isValidBookingState(location.state)) {
    return (
      <section>
        <h1>Подтверждение бронирования</h1>
        <p>Информация о бронировании недоступна</p>
        <Link to="/">Вернуться к форме бронирования</Link>
      </section>
    );
  }

  const { bookingData, total } = location.state;

  const optionNames: Record<string, string> = {
    popcorn: "Попкорн",
    drink: "Напиток",
    glasses: "3D-очки",
  };

  const optionsText = bookingData.options.length
    ? bookingData.options.map((option) => optionNames[option]).join(", ")
    : "нет";

  return (
    <section>
      <h1>Бронирование оформлено</h1>

      <p>Время сеанса: {bookingData.session}</p>
      <p>Дополнительные услуги: {optionsText}</p>

      <p>
        Способ получения:{" "}
        {bookingData.deliveryType === "email"
          ? `Электронный билет (${bookingData.email})`
          : "Получить в кассе"}
      </p>

      {bookingData.comment && <p>Комментарий: {bookingData.comment}</p>}

      <p>Итоговая стоимость: {total} ₽</p>

      <Link to="/">Вернуться к форме бронирования</Link>
    </section>
  );
}
