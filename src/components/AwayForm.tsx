
import { useState } from "react";
import type { Shift } from "../types/shift";

interface AwayFormProps {
  employees: string[];
  shifts: Shift[];
  onMarkAway: (employee: string) => void;
}

function AwayForm({ employees, shifts, onMarkAway }: AwayFormProps) {
  const [employee, setEmployee] = useState("");
  const [message, setMessage] = useState("");

  const availableEmployees = employees.filter((name) =>
    shifts.some(
      (shift) =>
        shift.employee === name &&
        shift.status !== "absence" &&
        shift.status !== "completed"
    )
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!employee || !availableEmployees.includes(employee)) {
      return;
    }

    onMarkAway(employee);
    setMessage(`${employee} merkitty poissaolevaksi.`);
    setEmployee("");
  };

  return (
    <section className="add-shift-section">
      <h2>Merkitse työntekijä poissaolevaksi</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="awayEmployee">Työntekijä</label>

        <select
          id="awayEmployee"
          value={employee}
          onChange={(event) => {
            setEmployee(event.target.value);
            setMessage("");
          }}
          required
        >
          <option value="">Valitse työntekijä</option>

          {availableEmployees.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        {availableEmployees.length === 0 && (
          <p className="error-message">
            Poissaolevaksi merkittäviä työntekijöitä ei ole.
          </p>
        )}

        {message && (
          <p className="success-message" role="status">
            ✓ {message}
          </p>
        )}

        <button
          type="submit"
          className="primary-button"
          disabled={!employee}
        >
          Vahvista poissaolo
        </button>
      </form>
    </section>
  );
}

export default AwayForm;
