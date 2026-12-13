export function SessionChoice() {
  return (
    <fieldset>
      <legend>Время сеанса</legend>

      <div>
        <input type="radio" id="session-12" name="session" value="12:00" />
        <label htmlFor="session-12">12:00</label>
      </div>

      <div>
        <input type="radio" id="session-16" name="session" value="16:00" />
        <label htmlFor="session-16">16:00</label>
      </div>

      <div>
        <input type="radio" id="session-20" name="session" value="20:00" />
        <label htmlFor="session-20">20:00</label>
      </div>
    </fieldset>
  );
}
