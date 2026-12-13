export function TicketOptions() {
  return (
    <fieldset>
      <legend>Дополнительные услуги</legend>

      <div>
        <input type="checkbox" id="popcorn" name="popcorn" value="popcorn" />
        <label htmlFor="popcorn">Попкорн</label>
      </div>

      <div>
        <input type="checkbox" id="drink" name="drink" value="drink" />
        <label htmlFor="drink">Напиток</label>
      </div>

      <div>
        <input type="checkbox" id="glasses" name="glasses" value="glasses" />
        <label htmlFor="glasses">3D-очки</label>
      </div>
    </fieldset>
  );
}
