
import { useState } from "react";
import type { Shift } from "../types/shift";

interface AwayManagerProps {
  shifts: Shift[];
  onReassign: (shiftId: number, employee: string) => string | null;
}

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function AwayManager({ shifts, onReassign }: AwayManagerProps) {
  const [selectedShift, setSelectedShift] = useState<number | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const awayShifts = shifts.filter(
    (shift) => shift.status === "absence"
  );

  const employees = [...new Set(shifts.map((shift) => shift.employee))];

  const activeAway = shifts.find(
    (shift) => shift.id === selectedShift
  );

  const availableEmployees = activeAway
    ? employees.filter((employee) => {
        if (employee === activeAway.employee) {
          return false;
        }

        // Employees with an absence cannot receive another shift.
        const isAway = shifts.some(
          (shift) =>
            shift.employee === employee &&
            shift.status === "absence"
        );

        if (isAway) {
          return false;
        }

        // Check whether the employee has another shift at the same time.
        return !shifts.some((shift) => {
          if (
            shift.employee !== employee ||
            shift.status === "absence" ||
            shift.id === activeAway.id
          ) {
            return false;
          }

          const shiftStart = timeToMinutes(shift.startTime);
          const shiftEnd = timeToMinutes(shift.endTime);
          const awayStart = timeToMinutes(activeAway.startTime);
          const awayEnd = timeToMinutes(activeAway.endTime);

          return shiftStart < awayEnd && shiftEnd > awayStart;
        });
      })
    : [];

  const handleReassign = () => {
    if (
      selectedShift === null ||
      !selectedEmployee ||
      !availableEmployees.includes(selectedEmployee)
    ) {
      return;
    }

    const result = onReassign(selectedShift, selectedEmployee);

    if (result) {
      setMessage(result);
      setMessageType("error");
      return;
    }

    setSelectedShift(null);
    setSelectedEmployee("");
    setMessage("Siirto onnistui!");
    setMessageType("success");
  };

  if (awayShifts.length === 0 && !message) {
    return null;
  }

  return (
    <section className="away-section">
      <div className="away-heading">
        <div>
          <h2>Poissaolot</h2>
          <p>Vuorot, jotka tarvitsevat korvaavan työntekijän.</p>
        </div>

        <span className="away-count">
          {awayShifts.length} avoinna
        </span>
      </div>

      {message && (
        <p
          className={
            messageType === "success"
              ? "success-message"
              : "error-message"
          }
          role="status"
        >
          {messageType === "success" ? "✓ " : "⚠ "}
          {message}
        </p>
      )}

      {awayShifts.map((shift) => (
        <div className="away-card" key={shift.id}>
          <div className="away-details">
            <h3>{shift.employee}</h3>
            <p>{shift.location}</p>
            <span>
              {shift.startTime} – {shift.endTime}
            </span>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              setSelectedShift(shift.id);
              setSelectedEmployee("");
              setMessage("");
            }}
          >
            Käsittele poissaolo
          </button>
        </div>
      ))}

      {activeAway && (
        <div className="reassign-panel">
          <h3>Valitse korvaava työntekijä</h3>

          <p>
            Vuoro: {activeAway.location} (
            {activeAway.startTime}–{activeAway.endTime})
          </p>

          <label htmlFor="replacement">
            Korvaava työntekijä
          </label>

          <select
            id="replacement"
            value={selectedEmployee}
            onChange={(event) => {
              setSelectedEmployee(event.target.value);
              setMessage("");
            }}
          >
            <option value="">Valitse työntekijä</option>

            {employees
              .filter((employee) => employee !== activeAway.employee)
              .map((employee) => {
                const available = availableEmployees.includes(employee);

                return (
                  <option
                    key={employee}
                    value={employee}
                    disabled={!available}
                  >
                    {employee}
                    {!available ? " (Ei käytettävissä)" : ""}
                  </option>
                );
              })}
          </select>

          {availableEmployees.length === 0 && (
            <p className="error-message">
              Sopivia korvaavia työntekijöitä ei löytynyt.
            </p>
          )}

          <div className="reassign-actions">
            <button
              className="secondary-button"
              onClick={() => {
                setSelectedShift(null);
                setSelectedEmployee("");
                setMessage("");
              }}
            >
              Peruuta
            </button>

            <button
              className="primary-button"
              onClick={handleReassign}
              disabled={
                !selectedEmployee ||
                !availableEmployees.includes(selectedEmployee)
              }
            >
              Vahvista siirto
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default AwayManager;
