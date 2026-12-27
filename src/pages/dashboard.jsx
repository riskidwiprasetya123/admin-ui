
import React, { useContext, useEffect, useState } from "react";
import MainLayout from "../components/Layouts/MainLayout";
import CardBalance from "../components/Fragments/CardBalance";
import CardGoal from "../components/Fragments/CardGoal";
import CardUpcomingBill from "../components/Fragments/CardUpcomingBill";
import CardRecentTransaction from "../components/Fragments/CardRecentTransaction";
import CardStatistic from "../components/Fragments/CardStatistic";
import CardExpenseBreakdown from "../components/Fragments/CardExpenseBreakdown";
import AppSnackbar from "../components/Elements/AppSnackbar";

import {
  expensesBreakdowns,
  bills,
  transactions,
  balances,
  expensesStatistics
} from "../data";

import { goalService } from "../services/dataService";
import { AuthContext } from "../context/authContext";

function Dashboard() {
  const [goals, setGoals] = useState({});
const { logout } = useContext(AuthContext);

	const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  }); 
  
  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

const fetchGoals = async () => {
  try {
    const data = await goalService();
    setGoals(data);
  } catch (err) {
    setSnackbar({ open: true, message: "Gagal mengambil data goals", severity: "error" });
    if (err.status === 401) {
      logout();
    }
  }
};

useEffect(() => {
  fetchGoals();
}, []);

console.log(goals);

  return (
    <MainLayout>
      <div className="grid sm:grid-cols-12 sm:grid-rows-3 gap-6 h-full">

        {/* Total Balance */}
        <div className="sm:col-span-4">
          <CardBalance data={balances} />
        </div>

        {/* Goals */}
        <div className="sm:col-span-4">
          <CardGoal data={goals} />
        </div>

        {/* Upcoming Bill */}
        <div className="sm:col-span-4">
          <CardUpcomingBill data={bills} />
        </div>

        {/* Recent Transactions */}
        <div className="sm:col-span-4 sm:row-span-2">
          <CardRecentTransaction data={transactions} />
        </div>

        {/* Statistics */}
        <div className="sm:col-span-8">
          <CardStatistic data={expensesStatistics} />
        </div>

        {/* Expenses Breakdown */}
        <div className="sm:col-span-8">
          <CardExpenseBreakdown data={expensesBreakdowns} />
        </div>

      </div>

      				<AppSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={handleCloseSnackbar}
        />
    </MainLayout>
  );
}

export default Dashboard;
