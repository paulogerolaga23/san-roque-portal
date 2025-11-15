import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, CategoryScale } from 'chart.js';
import axios from 'axios';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale);

// === Icons ===
const VerifiedIcon = () => (
  <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const UnverifiedIcon = () => (
  <svg className="w-4 h-4 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 102 0V6zm-1 9a1 1 0 110-2 1 1 0 010 2z" clipRule="evenodd" />
  </svg>
);

// === NEW === (Icon for the rejected list)
const RejectedIcon = () => (
  <svg className="w-4 h-4 mr-2 text-red-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
  </svg>
);
// =============

const AdminDashboard = () => {
  const [rejectedCount, setRejectedCount] = useState(0);
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [unverifiedCount, setUnverifiedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [event, setEvent] = useState([]);

  // === MODIFIED ===
  // Add `rejected` to the initial state
  const [recentUsers, setRecentUsers] = useState({ verified: [], unverified: [], rejected: [] });
  // =============

  useEffect(() => {
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Welcome back!',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
    });
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await axios.get('http://localhost/portal-backend/userCount.php');
      if (response.data.success) {
        setRejectedCount(parseInt(response.data.data.rejected_count));
        setUnverifiedCount(parseInt(response.data.data.unverified_count));
        setVerifiedCount(parseInt(response.data.data.verified_count));
      } else {
        console.log('Error:', response.data.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchReq = async () => {
    try {
      const response = await axios.get('http://localhost/portal-backend/requestCount.php');
      if (response.data.success) {
        setCompletedCount(parseInt(response.data.data.completed_count));
        setPendingCount(parseInt(response.data.data.pending_count));
      } else {
        console.log('Error:', response.data.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost/portal-backend/eventsToday.php');
      if (response.data.success) {
        setEvent(response.data.events);
      } else {
        console.log('Error:', response.data.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchRecentUsers = async () => {
    try {
      const response = await axios.get('http://localhost/portal-backend/getRecentUsers.php');
      if (response.data.success) {
        // === MODIFIED ===
        setRecentUsers(response.data.data); // Expects { verified: [...], unverified: [...], rejected: [...] }
      } else {
        console.log('Error fetching recent users:', response.data.message);
      }
    } catch (error) {
      console.error('Error fetching recent users:', error);
    }
  };

  useEffect(() => {
    fetchStatus();
    fetchReq();
    fetchEvents();
    fetchRecentUsers();
  }, []);

  const chartData = {
    labels: ['Verified Users', 'Unverified Users', 'Rejected Account'],
    datasets: [
      {
        label: 'Users',
        data: [verifiedCount, unverifiedCount, rejectedCount],
        backgroundColor: ['#2ecc71', '#f1c40f', '#e74c3c'],
        borderColor: ['#27ae60', '#f39c12', '#c0392b'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <motion.div className="bg-emerald-50 min-h-screen p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <motion.header className="flex items-center justify-between bg-white p-4 shadow-lg rounded-xl" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
        <h1 className="text-3xl font-bold text-emerald-700">Hello, Admin! 👋</h1>
      </motion.header>

      <main className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { label: 'Unverified Accounts', value: unverifiedCount, unit: 'user' },
          { label: 'File Requests', value: pendingCount, unit: 'file(s)' },
        ].map((item, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg text-center hover:bg-emerald-100 transition-all duration-300 cursor-pointer transform hover:scale-105"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <h2 className="text-emerald-500 text-sm font-medium">{item.label}</h2>
            <p className="text-4xl font-bold text-emerald-800 mt-2">{item.value}</p>
            <span className="text-gray-400">{item.unit}</span>
          </motion.div>
        ))}

        <motion.div className="bg-white p-6 rounded-2xl shadow-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h2 className="text-emerald-500 text-sm">Portal Status</h2>
          <div className="mt-4 space-y-3">
            <div className="flex justify-between text-emerald-700">
              <span>Verified Users:</span>
              <span className="font-semibold">{verifiedCount}</span>
            </div>
            <div className="flex justify-between text-emerald-700">
              <span>Completed Reports:</span>
              <span className="font-semibold">{completedCount}</span>
            </div>
          </div>
        </motion.div>

        {/* Recent User Activity Card */}
        <motion.div
          className="bg-white p-6 rounded-2xl shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-emerald-500 text-sm font-medium mb-4">Recent User Activity</h2>
          
          {/* Recent Verified List */}
          <div>
            <h3 className="text-md font-semibold text-emerald-700 mb-2">Recent Verified</h3>
            {recentUsers.verified.length > 0 ? (
              <ul className="space-y-2">
                {recentUsers.verified.map(user => (
                  <li key={user.id} className="flex items-center text-gray-700 text-sm">
                    <VerifiedIcon />
                    {user.first_name} {user.last_name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">No recent verified users.</p>
            )}
          </div>

          {/* Recent Unverified List */}
          <div className="mt-4">
            <h3 className="text-md font-semibold text-emerald-700 mb-2">New Unverified</h3>
            {recentUsers.unverified.length > 0 ? (
              <ul className="space-y-2">
                {recentUsers.unverified.map(user => (
                  <li key={user.id} className="flex items-center text-gray-700 text-sm">
                    <UnverifiedIcon />
                    {user.first_name} {user.last_name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">No new unverified users.</p>
            )}
          </div>

          {/* === NEW ===
              This is the new list for Rejected Users.
          */}
          <div className="mt-4">
            <h3 className="text-md font-semibold text-emerald-700 mb-2">Recent Rejected</h3>
            {recentUsers.rejected.length > 0 ? (
              <ul className="space-y-2">
                {recentUsers.rejected.map(user => (
                  <li key={user.id} className="flex items-center text-gray-700 text-sm">
                    <RejectedIcon />
                    {user.first_name} {user.last_name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">No recent rejected users.</p>
            )}
          </div>
          {/* ======================= */}

        </motion.div>

        <motion.div className="bg-white p-6 rounded-2xl shadow-lg col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <h2 className="text-emerald-500 text-sm">Population Status</h2>
          <div className="p-4 h-[400px] bg-emerald-50 rounded-xl mt-4">
            <Pie data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </motion.div>

        <motion.div className="bg-white p-6 rounded-2xl shadow-lg text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <h2 className="text-emerald-500 text-sm">Today's Event</h2>
          {event.length > 0 ? (
            <div className="mt-4">
              {event.map((eventItem) => (
                <motion.div className="bg-emerald-100 shadow rounded-lg mb-4" key={eventItem.id} whileHover={{ scale: 1.02 }}>
                  <div className="bg-emerald-600 rounded-t-lg p-3">
                    <h2 className="text-white font-bold text-md">{eventItem.event_title}</h2>
                  </div>
                  <div className="text-left p-3">
                    <p className="text-emerald-800">Date: {eventItem.event_date}</p>
                    <p className="text-emerald-800">Time: {eventItem.start_time} - {eventItem.end_time}</p>
                    <p className="text-emerald-800">Location: {eventItem.event_place}</p>
                    <p className="mt-2 text-gray-700">{eventItem.event_details}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No events for today.</p>
          )}
        </motion.div>
      </main>
    </motion.div>
  );
};

export default AdminDashboard;