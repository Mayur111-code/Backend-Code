// import React from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
// } from "recharts";
// import { Users, CheckCircle, AlertCircle, PlusCircle, LogOut } from "lucide-react";

// const taskData = [
//   { name: "Mon", tasks: 3 },
//   { name: "Tue", tasks: 5 },
//   { name: "Wed", tasks: 2 },
//   { name: "Thu", tasks: 8 },
//   { name: "Fri", tasks: 6 },
//   { name: "Sat", tasks: 4 },
//   { name: "Sun", tasks: 7 },
// ];

// const employees = [
//   { id: 1, name: "Arjun", email: "e@e.com", status: "Active" },
//   { id: 2, name: "Maya", email: "m@m.com", status: "Completed" },
//   { id: 3, name: "Rohan", email: "r@r.com", status: "Failed" },
// ];

// const InfinaDashboard = () => {
//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gradient-to-b from-indigo-700 to-indigo-900 text-white flex flex-col p-6 shadow-xl">
//         <h1 className="text-2xl font-extrabold mb-10 tracking-wide">⚡ Infina AI</h1>
//         <nav className="space-y-4">
//           {["Dashboard", "Employees", "Tasks", "Settings"].map((item, i) => (
//             <button
//               key={i}
//               className="w-full text-left px-4 py-2 rounded-lg hover:bg-indigo-600/70 transition-all"
//             >
//               {item}
//             </button>
//           ))}
//         </nav>
//         <div className="mt-auto">
//           <button className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg w-full transition">
//             <LogOut size={18} /> Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div className="flex-1 p-8">
//         {/* Navbar */}
//         <header className="flex justify-between items-center mb-8">
//           <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
//           <div className="flex items-center gap-4">
//             <input
//               type="text"
//               placeholder="Search..."
//               className="px-4 py-2 rounded-lg border border-gray-300 focus:ring focus:ring-indigo-300 outline-none"
//             />
//             <img
//               src="https://i.pravatar.cc/40"
//               alt="profile"
//               className="w-10 h-10 rounded-full border-2 border-indigo-500"
//             />
//           </div>
//         </header>

//         {/* Cards Section */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           {[
//             { icon: <Users size={28} />, label: "Active", value: 12, color: "indigo" },
//             { icon: <PlusCircle size={28} />, label: "New Tasks", value: 8, color: "green" },
//             { icon: <CheckCircle size={28} />, label: "Completed", value: 15, color: "blue" },
//             { icon: <AlertCircle size={28} />, label: "Failed", value: 2, color: "red" },
//           ].map((card, i) => (
//             <div
//               key={i}
//               className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg flex items-center gap-4 border border-gray-200 hover:scale-105 transition-transform"
//             >
//               <div className={`p-3 rounded-full bg-${card.color}-100 text-${card.color}-600`}>
//                 {card.icon}
//               </div>
//               <div>
//                 <p className="text-gray-500">{card.label}</p>
//                 <h3 className="text-2xl font-extrabold">{card.value}</h3>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Charts Section */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//           <div className="bg-white p-6 rounded-2xl shadow-lg border">
//             <h3 className="text-lg font-semibold mb-4">📈 Weekly Tasks</h3>
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={taskData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="tasks"
//                   stroke="#6366f1"
//                   strokeWidth={3}
//                   dot={{ r: 6 }}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>

//           <div className="bg-white p-6 rounded-2xl shadow-lg border">
//             <h3 className="text-lg font-semibold mb-4">📊 Task Overview</h3>
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={taskData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="tasks" fill="#10b981" radius={[10, 10, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Employee Table */}
//         <div className="bg-white p-6 rounded-2xl shadow-lg border">
//           <h3 className="text-lg font-semibold mb-4">👥 Employees</h3>
//           <table className="w-full border-collapse">
//             <thead>
//               <tr className="bg-indigo-50 text-left">
//                 <th className="p-3">ID</th>
//                 <th className="p-3">Name</th>
//                 <th className="p-3">Email</th>
//                 <th className="p-3">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {employees.map((emp) => (
//                 <tr key={emp.id} className="border-b hover:bg-gray-50 transition">
//                   <td className="p-3">{emp.id}</td>
//                   <td className="p-3 font-medium">{emp.name}</td>
//                   <td className="p-3">{emp.email}</td>
//                   <td className="p-3">
//                     <span
//                       className={`px-3 py-1 rounded-full text-sm font-semibold ${
//                         emp.status === "Active"
//                           ? "bg-indigo-100 text-indigo-700"
//                           : emp.status === "Completed"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {emp.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InfinaDashboard;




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

