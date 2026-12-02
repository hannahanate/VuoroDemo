
import { useState } from "react";
import type { Shift, ShiftStatus } from "../types/shift";
import ShiftCard from "./ShiftCard";

interface ShiftListProps {
  shifts: Shift[];
  onStatusChange: (id: number, status: ShiftStatus) => void;
}

type FilterStatus = "all" | ShiftStatus;

function ShiftList({ shifts, onStatusChange }: ShiftListProps) {
  // Keep track of the selected filter.
  const [filter, setFilter] = useState<FilterStatus>("all");

  // Show all shifts or only the ones matching the selected status.
  const filteredShifts =
    filter === "all"
      ? shifts
      : shifts.filter((shift) => shift.status === filter);

  return (
    <section className="shift-section">
      <div className="shift-section-heading">
        <h2>Päivän työvuorot</h2>

        {/* Let the user filter shifts by status. */}
        <select
          value={filter}
          onChange={(event) =>
            setFilter(event.target.value as FilterStatus)
          }
          aria-label="Suodata työvuoroja tilan mukaan"
        >
          <option value="all">Kaikki vuorot</option>
          <option value="planned">Suunnitellut</option>
          <option value="inProgress">Käynnissä</option>
          <option value="completed">Valmiit</option>
          <option value="absence">Poissaolot</option>
        </select>
      </div>

      {/* Display the filtered shifts. */}
      <div className="shift-list">
        {filteredShifts.length > 0 ? (
          filteredShifts.map((shift) => (
            <ShiftCard
              key={shift.id}
              shift={shift}
              onStatusChange={onStatusChange}
            />
          ))
        ) : (
          // Show a message if no shifts match the filter.
          <p className="empty-message">
            Ei työvuoroja valitulla suodattimella.
          </p>
        )}
      </div>
    </section>
  );
}

export default ShiftList;
