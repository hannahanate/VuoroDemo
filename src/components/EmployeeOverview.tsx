
import type { Shift } from "../types/shift";

interface EmployeeOverviewProps {
  employees: string[];
  shifts: Shift[];
}

function EmployeeOverview({ employees, shifts }: EmployeeOverviewProps) {
  // Get all shifts for one employee and sort them by start time.
  const getEmployeeShifts = (employee: string) =>
    shifts
      .filter((shift) => shift.employee === employee)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));

  // Work out the employee's current status based on their shifts.
  const getEmployeeStatus = (employee: string) => {
    const employeeShifts = getEmployeeShifts(employee);

    if (employeeShifts.some((shift) => shift.status === "absence")) {
      return "Poissa";
    }

    if (employeeShifts.some((shift) => shift.status === "inProgress")) {
      return "Töissä";
    }

    if (employeeShifts.some((shift) => shift.status === "planned")) {
      return "Suunniteltu";
    }

    return "Vapaa";
  };

  // Pick the most relevant shift to show next to the employee's name.
  const getRelevantShift = (employee: string) => {
    const employeeShifts = getEmployeeShifts(employee);

    return (
      employeeShifts.find((shift) => shift.status === "inProgress") ||
      employeeShifts.find((shift) => shift.status === "absence") ||
      employeeShifts.find((shift) => shift.status === "planned")
    );
  };

  // Count how many employees are in each status.
  const statusCounts = {
    Töissä: 0,
    Suunniteltu: 0,
    Poissa: 0,
    Vapaa: 0,
  };

  employees.forEach((employee) => {
    const status = getEmployeeStatus(employee);
    statusCounts[status as keyof typeof statusCounts]++;
  });

  return (
    <section className="employee-overview">
      <div className="employee-overview-heading">
        <div>
          <h2>Työntekijöiden tilanne</h2>
        </div>
      </div>

      <div className="employee-status-summary">
        <div>
          <strong>{statusCounts["Töissä"]}</strong>
          <span>Töissä</span>
        </div>
        <div>
          <strong>{statusCounts["Suunniteltu"]}</strong>
          <span>Suunniteltu</span>
        </div>
        <div>
          <strong>{statusCounts["Poissa"]}</strong>
          <span>Poissa</span>
        </div>
        <div>
          <strong>{statusCounts["Vapaa"]}</strong>
          <span>Vapaa</span>
        </div>
      </div>

      <div className="employee-list">
        {employees.map((employee) => {
          const status = getEmployeeStatus(employee);
          const relevantShift = getRelevantShift(employee);

          return (
            <div className="employee-row" key={employee}>
              <div className="employee-details">
                <strong>{employee}</strong>

                {relevantShift ? (
                  <span className="employee-shift">
                    {relevantShift.location} · {relevantShift.startTime}–
                    {relevantShift.endTime}
                  </span>
                ) : (
                  <span className="employee-shift">No shifts assigned</span>
                )}
              </div>

              <span className={`employee-status status-${status.toLowerCase()}`}>
                {status}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default EmployeeOverview;
