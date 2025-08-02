import React from "react";
import Sidebar from "../Components/Sidebar";
import GlobalStats from "../Components/GlobalStats";
import CoinTable from "../Components/CoinTable";

const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-60 w-full p-6 bg-gray-100 min-h-screen">
        <GlobalStats />
        <CoinTable />
      </main>
    </div>
  );
};

export default Dashboard;
