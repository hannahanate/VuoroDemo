
import { useState } from "react";
import Header from "./components/Header";
import Login from "./components/Login";
import ShiftList from "./components/ShiftList";
import AwayManager from "./components/AwayManager";
import AwayForm from "./components/AwayForm";
import AddShiftForm from "./components/AddShiftForm";
import EmployeeOverview from "./components/EmployeeOverview";
import { initialShifts } from "./data/shifts";
import type { Shift, ShiftStatus } from "./types/shift";
import "./App.css";

// Store the details shown in the activity log.
interface Activity {
  id: number;
  time: string;
  message: string;
  details: string;
}

// Convert times into minutes so they are easier to compare.
function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// Get the current time for the activity log.
function getCurrentTime(): string {
  return new Date().toLocaleTimeString("fi-FI", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function App() {
  // Keep the user logged in while the app is open.
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Load the example shifts when the app starts.
  const [shifts, setShifts] = useState(initialShifts);
  const [activities, setActivities] = useState<Activity[]>([]);

  // Add a new entry whenever something changes.
  const addActivity = (message: string, details: string) => {
    const newActivity: Activity = {
      id: Date.now(),
      time: getCurrentTime(),
      message,
      details,
    };

    setActivities((currentActivities) => [
      newActivity,
      ...currentActivities,
    ]);
  };

  // Update the status of a shift.
  const handleStatusChange = (id: number, status: ShiftStatus) => {
    const shift = shifts.find((item) => item.id === id);

    if (!shift || shift.status === status) {
      return;
    }

    setShifts((currentShifts) =>
      currentShifts.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    const statusLabels: Record<ShiftStatus, string> = {
      planned: "Suunniteltu",
      inProgress: "Käynnissä",
      completed: "Valmis",
      absence: "Poissaolo",
    };

    addActivity(
      "Työvuoron tila muutettu",
      `${shift.employee} · ${statusLabels[status]}`
    );
  };

  // Mark an employee's unfinished shifts as Away.
  const handleMarkAway = (employee: string) => {
    const affectedShifts = shifts.filter(
      (shift) =>
        shift.employee === employee && shift.status !== "completed"
    );

    if (affectedShifts.length === 0) {
      return;
    }

    setShifts((currentShifts) =>
      currentShifts.map((shift) =>
        shift.employee === employee && shift.status !== "completed"
          ? { ...shift, status: "absence" }
          : shift
      )
    );

    addActivity(
      "Työntekijä merkitty poissaolevaksi",
      `${employee} · ${affectedShifts.length} työvuoroa`
    );
  };

  // Move an away employee's shift to someone else.
  const handleReassign = (
    shiftId: number,
    employee: string
  ): string | null => {
    const targetShift = shifts.find(
      (shift) => shift.id === shiftId
    );

    if (!targetShift || targetShift.status !== "absence") {
      return "Työvuoroa ei löytynyt tai sitä ei voi siirtää.";
    }

    // Make sure the replacement employee is not Away.
    const replacementIsAway = shifts.some(
      (shift) =>
        shift.employee === employee &&
        shift.status === "absence"
    );

    if (replacementIsAway) {
      return "Työntekijä on merkitty poissaolevaksi eikä voi ottaa vastaan työvuoroa.";
    }

    const newStart = timeToMinutes(targetShift.startTime);
    const newEnd = timeToMinutes(targetShift.endTime);

    // Check that the replacement has no overlapping shifts.
    const hasConflict = shifts.some((shift) => {
      if (
        shift.employee !== employee ||
        shift.status === "absence" ||
        shift.id === shiftId
      ) {
        return false;
      }

      const existingStart = timeToMinutes(shift.startTime);
      const existingEnd = timeToMinutes(shift.endTime);

      return newStart < existingEnd && existingStart < newEnd;
    });

    if (hasConflict) {
      return "Työntekijällä on jo työvuoro kyseiseen aikaan.";
    }

    // Update the shift after all checks have passed.
    setShifts((currentShifts) =>
      currentShifts.map((shift) =>
        shift.id === shiftId
          ? { ...shift, employee, status: "planned" }
          : shift
      )
    );

    addActivity(
      "Työvuoro siirretty",
      `${targetShift.employee} → ${employee} · ${targetShift.location}`
    );

    return null;
  };

  // Add a new shift if the employee is available.
  const handleAddShift = (newShift: Shift): string | null => {
    // An away employee cannot receive new shifts.
    const employeeIsAway = shifts.some(
      (shift) =>
        shift.employee === newShift.employee &&
        shift.status === "absence"
    );

    if (employeeIsAway) {
      return "Kyseinen työntekijä on merkitty poissaolevaksi eikä voi vastaanottaa työvuoroja tänään.";
    }

    const newStart = timeToMinutes(newShift.startTime);
    const newEnd = timeToMinutes(newShift.endTime);

    // Check for another shift at the same time.
    const hasConflict = shifts.some((shift) => {
      if (
        shift.employee !== newShift.employee ||
        shift.status === "absence"
      ) {
        return false;
      }

      const existingStart = timeToMinutes(shift.startTime);
      const existingEnd = timeToMinutes(shift.endTime);

      return newStart < existingEnd && existingStart < newEnd;
    });

    if (hasConflict) {
      return "Työntekijällä on jo työvuoro kyseiseen aikaan.";
    }

    setShifts((currentShifts) => [...currentShifts, newShift]);

    addActivity(
      "Uusi työvuoro lisätty",
      `${newShift.employee} · ${newShift.location} · ${newShift.startTime}–${newShift.endTime}`
    );

    return null;
  };

  // Get a list of employees without duplicates.
  const employees = [
    ...new Set(shifts.map((shift) => shift.employee)),
  ];

  // Calculate the numbers shown at the top of the dashboard.
  const totalShifts = shifts.length;

  const completedShifts = shifts.filter(
    (shift) => shift.status === "completed"
  ).length;

  const issues = shifts.filter(
    (shift) => shift.status === "absence"
  ).length;

  // Show the login page until the user signs in.
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="page-heading">
          <div>
            <h2>Työvuorot</h2>
            <p>Maanantai 30. marraskuuta 2026</p>
          </div>

          {/* Let the user return to the login page. */}
          <button
            className="secondary-button"
            onClick={() => setIsLoggedIn(false)}
          >
            Log out
          </button>
        </div>

        {/* Show a quick summary of the day's shifts. */}
        <section className="summary">
          <div className="summary-card">
            <span>Työvuoroja</span>
            <strong>{totalShifts}</strong>
          </div>

          <div className="summary-card">
            <span>Työntekijöitä</span>
            <strong>{employees.length}</strong>
          </div>

          <div className="summary-card">
            <span>Valmiita</span>
            <strong>{completedShifts}</strong>
          </div>

          <div className="summary-card issue-card">
            <span>Poikkeamia</span>
            <strong>{issues}</strong>
          </div>
        </section>

        {/* Show each employee's current availability. */}
        <EmployeeOverview
          employees={employees}
          shifts={shifts}
        />

        {/* Form for adding new shifts. */}
        <AddShiftForm
          employees={employees}
          onAddShift={handleAddShift}
        />

        {/* Handle employee absences and replacement shifts. */}
        <div className="away-management-grid">
          <AwayForm
            employees={employees}
            shifts={shifts}
            onMarkAway={handleMarkAway}
          />

          <AwayManager
            shifts={shifts}
            onReassign={handleReassign}
          />
        </div>

        {/* Show the shift list and activity history. */}
        <div className="dashboard-bottom-grid">
          <ShiftList
            shifts={shifts}
            onStatusChange={handleStatusChange}
          />

          <section className="activity-section">
            <div className="activity-heading">
              <div>
                <h2>Tapahtumaloki</h2>
                <p>Päivän tapahtumat</p>
              </div>

              <span className="activity-count">
                {activities.length} tapahtumaa
              </span>
            </div>

            {activities.length === 0 ? (
              <p className="empty-message">
                Ei vielä tapahtumia. Tehdyt muutokset näkyvät täällä.
              </p>
            ) : (
              <div className="activity-list">
                {activities.map((activity) => (
                  <div className="activity-item" key={activity.id}>
                    <span className="activity-time">
                      {activity.time}
                    </span>

                    <div className="activity-details">
                      <strong>{activity.message}</strong>
                      <p>{activity.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
