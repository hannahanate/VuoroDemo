
import { useState } from "react";
import type { FormEvent } from "react";
import type { Shift } from "../types/shift";

interface AddShiftFormProps {
  employees: string[];
  onAddShift: (shift: Shift) => string | null;
}

function AddShiftForm({ employees, onAddShift }: AddShiftFormProps) {
  const [employee, setEmployee] = useState("");
  const [location, setLocation] = useState("");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("12:00");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!employee || !location.trim()) {
      setError("Täytä kaikki pakolliset kentät.");
      return;
    }

    if (startTime >= endTime) {
      setError("Loppuajan täytyy olla alkuaikaa myöhemmin.");
      return;
    }

    const newShift: Shift = {
      id: Date.now(),
      employee,
      location: location.trim(),
      startTime,
      endTime,
      status: "planned",
    };

    const result = onAddShift(newShift);

    if (result) {
      setError(result);
      return;
    }

    setEmployee("");
    setLocation("");
    setStartTime("08:00");
    setEndTime("12:00");
    setError("");
  };

  return (
    <section className="add-shift-section">
      <h2>Lisää työvuoro</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="employee">Työntekijä</label>
        <select
          id="employee"
          value={employee}
          onChange={(event) => {
            setEmployee(event.target.value);
            setError("");
          }}
          required
        >
          <option value="">Valitse työntekijä</option>

          {employees.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <label htmlFor="location">Työkohde</label>
        <input
          id="location"
          value={location}
          onChange={(event) => {
            setLocation(event.target.value);
            setError("");
          }}
          placeholder="Esim. Toimisto, Helsinki"
          required
        />

        <div className="time-fields">
          <div>
            <label htmlFor="startTime">Alkaa</label>
            <input
              id="startTime"
              type="time"
              value={startTime}
              onChange={(event) => {
                setStartTime(event.target.value);
                setError("");
              }}
              required
            />
          </div>

          <div>
            <label htmlFor="endTime">Päättyy</label>
            <input
              id="endTime"
              type="time"
              value={endTime}
              onChange={(event) => {
                setEndTime(event.target.value);
                setError("");
              }}
              required
            />
          </div>
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="primary-button">
          Lisää työvuoro
        </button>
      </form>
    </section>
  );
}

export default AddShiftForm;
