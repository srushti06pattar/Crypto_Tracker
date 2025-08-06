import React, { useContext } from "react";
import Sidebar from "../Components/Sidebar";
import GlobalStats from "../Components/GlobalStats";
import CoinTable from "../Components/CoinTable";
import { AuthContext } from "../Components/AuthContext";

const Dashboard = () => {
  const { currentUser } = useContext(AuthContext);

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-60 w-full p-6 bg-gray-100 min-h-screen overflow-y-auto">
        
        {/* Welcome Message */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            👋 Welcome back,{" "}
            <span className="text-pink-900">
              {currentUser?.name || "Trader"}
            </span>
            !
          </h1>
          <p className="text-gray-600">
            Here’s your latest crypto market update 📈
          </p>
        </div>

        <GlobalStats />
        <CoinTable />
      </main>
    </div>
  );
};

export default Dashboard;
