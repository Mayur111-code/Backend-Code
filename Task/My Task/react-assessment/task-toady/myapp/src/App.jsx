import React from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import "chart.js/auto";

function App() {
  // Example Data
  const summaryStats = [
    { label: "Total Users", value: 1284, color: "bg-blue-500" },
    { label: "Active Sessions", value: 87, color: "bg-green-500" },
    { label: "Growth Rate", value: "12.8%", color: "bg-yellow-500" },
    { label: "Revenue", value: "$14,500", color: "bg-purple-500" }
  ];

  const barData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Monthly Sales",
        data: [12000, 15000, 10000, 18500, 16000, 20500],
        backgroundColor: "#3b82f6"
      }
    ]
  };

  const doughnutData = {
    labels: ["Students", "Professionals", "Guests"],
    datasets: [
      {
        data: [64, 25, 11],
        backgroundColor: ["#10b981", "#6366f1", "#f59e42"],
        borderColor: ["#fff", "#fff", "#fff"],
        borderWidth: 2
      }
    ]
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md py-8 px-6 hidden md:flex flex-col">
        <div className="text-2xl font-bold mb-4">Prompt Engineer</div>
        <nav className="flex flex-col gap-4">
          <a className="text-blue-600 font-semibold" href="/">Dashboard</a>
          <a className="text-gray-700" href="/">Reports</a>
          <a className="text-gray-700" href="/">Settings</a>
        </nav>
        <div className="mt-auto">
          <button className="bg-blue-500 text-white px-4 py-2 rounded w-full mt-8">Upgrade</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Professional Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-gray-600">Hi, Prompt Engineer!</span>
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Profile"
              className="h-10 w-10 rounded-full border border-gray-300"
            />
          </div>
        </header>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {summaryStats.map((stat, idx) => (
            <div key={idx} className={`p-5 rounded-lg shadow ${stat.color} text-white`}>
              <div className="font-light text-lg">{stat.label}</div>
              <div className="mt-2 font-bold text-3xl">{stat.value}</div>
            </div>
          ))}
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="mb-3 font-semibold text-gray-700">Monthly Sales Overview</div>
            <Bar data={barData} options={{
              responsive: true,
              plugins: { legend: { display: false } }
            }} />
          </div>
          <div className="bg-white rounded-lg p-6 shadow flex flex-col items-center">
            <div className="mb-3 font-semibold text-gray-700">Audience Segmentation</div>
            <Doughnut data={doughnutData} />
            <div className="flex justify-center gap-6 mt-4">
              {doughnutData.labels.map((label, idx) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className="inline-block w-3 h-3 rounded-full"
                    style={{ backgroundColor: doughnutData.datasets.backgroundColor[idx] }}
                  />
                  <span className="text-gray-700">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Activity Table */}
        <section className="bg-white rounded-lg p-6 shadow">
          <h2 className="font-semibold text-gray-700 mb-4">Recent Activities</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full table-fixed">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left text-gray-600 font-medium">User</th>
                  <th className="px-4 py-2 text-left text-gray-600 font-medium">Action</th>
                  <th className="px-4 py-2 text-left text-gray-600 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-4 py-2">Alex Johnson</td>
                  <td className="px-4 py-2">Created a new prompt</td>
                  <td className="px-4 py-2">2025-09-14</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-4 py-2">Samantha Lee</td>
                  <td className="px-4 py-2">Updated dashboard settings</td>
                  <td className="px-4 py-2">2025-09-13</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-2">Priya Sharma</td>
                  <td className="px-4 py-2">Shared dashboard</td>
                  <td className="px-4 py-2">2025-09-12</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
