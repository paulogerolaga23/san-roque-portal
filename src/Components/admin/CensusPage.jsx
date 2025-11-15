import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import axios from 'axios';
import { toast } from 'react-toastify'; 
import DataTable from 'react-data-table-component'; // Using DataTable for the modal list

// --- Helper Components ---

// Simplified DataTable for the modal view
function PurokUsersModal({ purok, users, isLoading, onClose }) {
    const userColumns = [
        { name: 'ID', selector: row => row.id, sortable: true, width: '80px' },
        { name: 'Name', selector: row => `${row.first_name} ${row.last_name}`, sortable: true, grow: 2 },
        { name: 'Contact', selector: row => row.contact_number, sortable: true },
        { name: 'Address', selector: row => row.address, sortable: true, wrap: true },
    ];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-bold mb-4 text-emerald-700">Verified Residents in {purok}</h2>
                
                {isLoading ? (
                    <p className="text-center text-gray-500">Loading residents...</p>
                ) : (
                    <div className="border rounded-lg overflow-hidden">
                        <DataTable
                            columns={userColumns}
                            data={users}
                            pagination
                            noHeader
                            highlightOnHover
                            customStyles={{
                                headCells: {
                                    style: {
                                        fontWeight: "bold",
                                        backgroundColor: "#f0fdf4",
                                        color: "#047857",
                                    }
                                }
                            }}
                        />
                    </div>
                )}
                <div className="mt-6 text-right">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

function SummaryCard({ label, value }) {
    return (
        <div className="bg-gray-200 text-center rounded-lg p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-700">{label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
    );
}

// --- MAIN COMPONENT ---
export default function CensusPage() {
    const [populationData, setPopulationData] = useState([]);
    const [error, setError] = useState(null);
    
    // --- STATES FOR DRILL-DOWN ---
    const [selectedPurok, setSelectedPurok] = useState(null);
    const [purokUsers, setPurokUsers] = useState([]);
    const [isPurokModalOpen, setIsPurokModalOpen] = useState(false);
    const [isLoadingUsers, setIsLoadingUsers] = useState(false);
    // -----------------------------

    // Predefined list of 5 purok values
    const purokList = ["Purok 1", "Purok 2", "Purok 3", "Purok 4", "Purok 5"];

    // Function to fetch and process general census data
    const fetchCensusData = () => {
        setError(null);
        axios.get('http://localhost/portal-backend/census.php')
            .then((response) => {
                if (response.status !== 200) throw new Error(`HTTP error! Status: ${response.status}`);
                
                // IMPORTANT: The PHP file returns the raw array (no success: true wrapper)
                const data = response.data; 
                
                if (Array.isArray(data)) {
                    const fullData = purokList.map(purok => {
                        // Match property name from PHP: item.purok
                        const found = data.find(item => item.purok === purok);
                        return found || { purok, count: 0 };
                    });
                    setPopulationData(fullData);
                } else {
                    setPopulationData(purokList.map(purok => ({ purok, count: 0 })));
                    setError('Unexpected data format received from server');
                }
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setPopulationData(purokList.map(purok => ({ purok, count: 0 })));
                setError(error.message || 'Failed to fetch data');
            });
    };
    
    // --- Function to fetch users for the selected purok ---
    const fetchUsersByPurok = async (purokName) => {
        setIsLoadingUsers(true);
        setSelectedPurok(purokName);

        try {
            // This requires your getUsersByPurok.php file to be set up!
            const response = await axios.get(
                `http://localhost/portal-backend/getUsersByPurok.php?purok=${encodeURIComponent(purokName)}`
            );
            
            if (response.data.success) {
                setPurokUsers(response.data.data);
                setIsPurokModalOpen(true);
            } else {
                setPurokUsers([]);
                toast.error(response.data.message || `No users found in ${purokName}.`);
            }
        } catch (error) {
            console.error('Error fetching users by purok:', error);
            toast.error('Error fetching user list.');
        } finally {
            setIsLoadingUsers(false);
        }
    };

    // --- Handler for clicking a bar in the chart ---
    const handleBarClick = (data, index) => {
        // Data contains the properties of the clicked bar (e.g., {purok: "Purok 3", count: 5})
        if (data && data.purok) {
            fetchUsersByPurok(data.purok);
        }
    };

    useEffect(() => {
        fetchCensusData();
    }, []);

    // Calculated values
    const totalPopulation = populationData.reduce((sum, p) => sum + (p.count || 0), 0);
    // Find the most populated, handling case where populationData might be empty initially
    const mostPopulated = populationData.reduce((max, p) => (p.count > (max.count || 0) ? p : max), populationData[0] || { purok: 'N/A', count: 0 });
    const averagePopulation = populationData.length ? (totalPopulation / populationData.length).toFixed(2) : '0.00';

    return (
        <div className="min-h-screen bg-gray-100 p-6" key={populationData.length}>
            <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-6">
                <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Census Dashboard</h1>

                {/* Refresh Button */}
                <div className="text-right mb-4">
                    <button
                        onClick={fetchCensusData}
                        className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                    >
                        Refresh Data
                    </button>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg text-center">
                        Error: {error}
                    </div>
                )}

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    <SummaryCard label="Total Population" value={totalPopulation} />
                    <SummaryCard label="Number of Purok" value={populationData.length} />
                    <SummaryCard label="Most Populated Purok" value={mostPopulated.purok} />
                    <SummaryCard label="Average Population" value={averagePopulation} />
                </div>

                {/* Bar Chart */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Number of Residents per Purok</h2>
                    {populationData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart
                                data={populationData}
                                layout="vertical"
                                margin={{ top: 10, right: 20, left: 20, bottom: 5 }}
                                // Set style to indicate interactivity
                                style={{ cursor: 'pointer' }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="purok" type="category" />
                                <Tooltip />
                                {/* Bind the click event to the Bar component */}
                                <Bar 
                                    dataKey="count" 
                                    fill="#3B82F6" 
                                    onClick={handleBarClick} // Bar click handles the drill-down
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-center text-gray-500">
                            {error ? error : 'No data available. Please check the backend or data source.'}
                        </p>
                    )}
                </div>
            </div>
            
            {/* --- MODAL RENDERING --- */}
            {isPurokModalOpen && selectedPurok && (
                <PurokUsersModal
                    purok={selectedPurok}
                    users={purokUsers}
                    isLoading={isLoadingUsers}
                    onClose={() => setIsPurokModalOpen(false)}
                />
            )}
            {/* ------------------------- */}
        </div>
    );
}