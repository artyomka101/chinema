import { useState, type SubmitEvent } from "react";
import { SessionChoice } from "./SessionChoice";
import { TicketOptions } from "./TicketOptions";
import { BookingComment } from "./BookingComment";
import { useNavigate } from "react-router";
import { calculateBookingTotal } from "../../utils/booking";

export type deliveryType = "email" | "pickup";

export interface BookingData {
  session: string;
  options: string[];
  comment: string;
  deliveryType: deliveryType;
  email: string;
}

function getMissingFields(data: BookingData): string[] {
  const missing: string[] = [];

  if (data.session === "") {
    missing.push("Сеанс");
  }

  if (data.deliveryType === "email" && data.email === "") {
    missing.push("Email");
  }

  return missing;
}

export function BookingForm() {
  const [deliveryType, setDeliveryType] = useState<deliveryType>("email");
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const navigate = useNavigate();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const session = formData.get("session");
    const comment = formData.get("comment");
    const delivery = formData.get("delivery");
    const email = formData.get("email");
    const options = formData.getAll("options");

    const currentDelivery: deliveryType =
      delivery === "pickup" ? "pickup" : "email";

    const bookingData: BookingData = {
      session: session ? String(session).trim() : "",
      options: options.map((entry) => String(entry)),
      comment: comment ? String(comment).trim() : "",
      deliveryType: currentDelivery,
      email: currentDelivery === "email" && email ? String(email).trim() : "",
    };

    const missing = getMissingFields(bookingData);

    if (missing.length > 0) {
      setMissingFields(missing);
      return;
    }

    const total = calculateBookingTotal(
      bookingData.session,
      bookingData.options,
    );

    navigate("/booking/completed", {
      state: { bookingData, total },
    });
  }

  function handleChange() {
    setMissingFields([]);
  }

  return (
    <form onSubmit={handleSubmit} onChange={handleChange} noValidate>
      <SessionChoice />
      <TicketOptions />
      <fieldset>
        <legend>Способ получения билета</legend>
        <label>
          <input
            type="radio"
            name="delivery"
            value="email"
            checked={deliveryType === "email"}
            onChange={() => setDeliveryType("email")}
          />
          Электронный билет
        </label>

        <label>
          <input
            type="radio"
            name="delivery"
            value="pickup"
            checked={deliveryType === "pickup"}
            onChange={() => setDeliveryType("pickup")}
          />
          Получить в кассе
        </label>
        {deliveryType === "email" ? (
          <label>
            Email: <input type="email" name="email" />
          </label>
        ) : (
          <p>Билет можно получить в кассе кинотеатра перед сеансом</p>
        )}
      </fieldset>
      <BookingComment />

      {missingFields.length > 0 && (
        <p role="alert">
          Заполните обязательные поля: {missingFields.join(", ")}
        </p>
      )}
      <button type="submit">Забронировать</button>
    </form>
  );
}
