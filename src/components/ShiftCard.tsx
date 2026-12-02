
import type { Shift, ShiftStatus } from "../types/shift";

interface ShiftCardProps {
  shift: Shift;
  onStatusChange: (id: number, status: ShiftStatus) => void;
}

const statusLabels: Record<ShiftStatus, string> = {
  planned: "Suunniteltu",
  inProgress: "Käynnissä",
  completed: "Valmis",
  absence: "Poissaolo",
};

function ShiftCard({ shift, onStatusChange }: ShiftCardProps) {
  return (
    <article className="shift-card">
      <div className="shift-info">
        <h3>{shift.employee}</h3>
        <p>{shift.location}</p>
        <span>
          {shift.startTime} – {shift.endTime}
        </span>
      </div>

      <div className="shift-actions">
        <span className={`status status-${shift.status}`}>
          {statusLabels[shift.status]}
        </span>

        {shift.status !== "absence" && (
          <select
            value={shift.status}
            onChange={(event) =>
              onStatusChange(
                shift.id,
                event.target.value as ShiftStatus
              )
            }
            aria-label={`Muuta työntekijän ${shift.employee} vuoron tilaa`}
          >
            <option value="planned">Suunniteltu</option>
            <option value="inProgress">Käynnissä</option>
            <option value="completed">Valmis</option>
          </select>
        )}
      </div>
    </article>
  );
}

export default ShiftCard;
