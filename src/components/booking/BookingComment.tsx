export function BookingComment() {
  return (
    <fieldset>
      <legend>Комментарий к бронированию</legend>

      <label htmlFor="comment">Пожелания к бронированию</label>
      <textarea id="comment" name="comment" />
    </fieldset>
  );
}
