import React, { useState, useEffect } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import axios from "axios";
import { toast } from "react-toastify";
import './admin.css';
import DataTable from 'react-data-table-component';

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales: { "en-US": enUS },
});

const EventPage = () => {
    const [events, setEvents] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [eventTitle, setEventTitle] = useState("");
    const [eventDetails, setEventDetails] = useState("");
    const [eventPlace, setEventPlace] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [activeTab, setActiveTab] = useState("calendar");

    // Helper function to combine date and time strings into a Date object
    const combineDateTime = (dateString, time12hr) => {
        if (!dateString || !time12hr) return null;
        const combinedString = `${dateString} ${time12hr}`;
        return new Date(combinedString);
    };

    // Fetch events from backend and format for the calendar
    const fetchEvent = () => {
        axios
            .get("http://localhost/portal-backend/getEvents.php")
            .then((response) => {
                if (response.data.success) {
                    const formattedEvents = response.data.events.map(event => ({
                        title: event.event_title, 
                        start: combineDateTime(event.event_date, event.start_time),
                        end: combineDateTime(event.event_date, event.end_time),
                        ...event
                    }));

                    setEvents(formattedEvents.filter(e => e.start && e.end)); 
                } else {
                    toast.error("Failed to load events.");
                }
            })
            .catch((error) => {
                console.error("Error fetching events:", error);
                toast.error("Error fetching events.");
            });
    };
    
    // Initial data fetch on mount
    useEffect(() => {
        fetchEvent();
    }, []);

    const handleDeleteEvent = (eventId) => {
        if (window.confirm("Are you sure you want to delete this event?")) {
            axios
                .post("http://localhost/portal-backend/deleteEvent.php", { id: eventId })
                .then((response) => {
                    if (response.data.success) {
                        toast.success("Event deleted successfully!");
                        fetchEvent();
                    } else {
                        toast.error("Failed to delete event!");
                    }
                })
                .catch((error) => {
                    console.error("Error deleting event:", error);
                    toast.error("An error occurred while deleting the event.");
                });
        }
    };


    const columns = [
        { name: 'ID', selector: row => row.id, sortable: true },
        { name: 'Event Title', selector: row => row.event_title, sortable: true, wrap: true },
        { 
            name: 'Event Date', 
            selector: row => row.event_date, 
            sortable: true,
        },
        { name: 'Start Time', selector: row => row.start_time, sortable: true },
        { name: 'End Time', selector: row => row.end_time, sortable: true },
        { name: 'Event Place', selector: row => row.event_place, sortable: true },
        { name: 'Event Details', selector: row => row.event_details, sortable: true, wrap: true },
        {
            name: 'Actions',
            cell: row => (
                <>
                    <button
                        onClick={() => handleDeleteEvent(row.id)}
                        className="text-red-600 hover:text-red-800 font-semibold mr-2 transition-colors duration-200"
                    >
                        Delete Event
                    </button>
                </>
            ),
        },
    ];


    const handleSelectSlot = ({ start }) => {
        setSelectedDate(start);
        setEventTitle("");
        setEventDetails("");
        setEventPlace("");
        setStartTime("");
        setEndTime("");
        setIsModalOpen(true);
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    const handleAddEvent = () => {
        if (!eventTitle || !eventDetails || !eventPlace || !startTime || !endTime || !selectedDate) {
            toast.error("All fields are required!");
            return;
        }

        const convertTo12HourFormat = (time) => {
            const [hours, minutes] = time.split(":");
            let hour = parseInt(hours);
            const suffix = hour >= 12 ? "PM" : "AM";
            if (hour > 12) hour -= 12;
            if (hour === 0) hour = 12; 
            return `${hour}:${minutes} ${suffix}`;
        };

        const startTime12Hr = convertTo12HourFormat(startTime);
        const endTime12Hr = convertTo12HourFormat(endTime);
        
        const eventDate = format(selectedDate, 'yyyy-MM-dd');

        const newEventData = {
            event_title: eventTitle,
            event_date: eventDate, 
            start_time: startTime12Hr, 
            end_time: endTime12Hr, 
            event_place: eventPlace,
            event_details: eventDetails,
            event_status: "Scheduled", 
        };

        axios
            .post("http://localhost/portal-backend/saveEvent.php", newEventData)
            .then((response) => {
                if (response.data.success) {
                    toast.success("Event added successfully!");
                    fetchEvent(); 
                } else {
                    toast.error("Failed to save event!");
                }
            })
            .catch((error) => {
                console.error("Error saving event:", error);
                toast.error("An error occurred while saving the event.");
            });

        setIsModalOpen(false); 
    };

    return (
        // FINAL FIX: Removed md:ml-64 to eliminate doubled margin and unnecessary gap.
        <div className="p-4 w-full -mt-12"> 
            
            <h1 className="text-2xl font-bold text-center mb-6">Event Calendar</h1>
            
            {/* Tabs */}
            <div className="flex justify-center mb-4">
                <button
                    onClick={() => handleTabChange("calendar")}
                    className={`px-4 py-2 font-semibold ${activeTab === "calendar" ? "border-b-2 border-blue-500 text-blue-500" : "text-gray-600"}`}
                >
                    Calendar View
                </button>
                <button
                    onClick={() => handleTabChange("eventManagement")}
                    className={`px-4 py-2 font-semibold ${activeTab === "eventManagement" ? "border-b-2 border-blue-500 text-blue-500" : "text-gray-600"}`}
                >
                    Event Management
                </button>
            </div>
            
            {activeTab === "calendar" && ( 
                // Calendar Wrapper
                <div className="bg-white p-4 rounded-lg shadow-lg"> 
                    <Calendar
                        localizer={localizer}
                        events={events} 
                        startAccessor="start"
                        endAccessor="end"
                        titleAccessor="title"
                        selectable
                        onSelectSlot={handleSelectSlot}
                        style={{ height: "600px", minHeight: "500px" }}
                        views={["month", "agenda"]} 
                        defaultView="month"
                        toolbar
                    />
                </div>
            )}
            
            {activeTab === "eventManagement" && (
                <div className="shadow-lg rounded-lg overflow-hidden bg-white">
                    {events.length > 0 ? (
                        <DataTable
                            columns={columns}
                            data={events}
                            pagination
                            highlightOnHover
                            striped
                        />
                    ) : (
                        <p className="p-10 text-center text-gray-500">No events available for management.</p>
                    )}
                </div>
            )}
            
            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 flex justify-center items-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-2xl w-96 max-w-full">
                        <h2 className="text-xl font-bold text-center mb-4">Add Event</h2>
                        
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">Selected Date</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border rounded-lg bg-gray-100"
                                value={selectedDate ? format(selectedDate, 'PPP') : ""}
                                readOnly
                            />
                        </div>
                        
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">Event Title</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border rounded-lg"
                                value={eventTitle}
                                onChange={(e) => setEventTitle(e.target.value)}
                                placeholder="Enter event title"
                            />
                        </div>
                        
                        {/* Start Time */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">Start Time</label>
                            <input
                                type="time"
                                className="w-full px-3 py-2 border rounded-lg"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                            />
                        </div>
                        
                        {/* End Time (only show after selecting start time) */}
                        {startTime && (
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">End Time</label>
                                <input
                                    type="time"
                                    className="w-full px-3 py-2 border rounded-lg"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    min={startTime} 
                                />
                            </div>
                        )}
                        
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">Event Place</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border rounded-lg"
                                value={eventPlace}
                                onChange={(e) => setEventPlace(e.target.value)}
                                placeholder="Enter event place"
                            />
                        </div>
                        
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">Event Details</label>
                            <textarea
                                className="w-full px-3 py-2 border rounded-lg"
                                value={eventDetails}
                                onChange={(e) => setEventDetails(e.target.value)}
                                placeholder="Enter event details"
                            />
                        </div>
                        
                        <div className="flex justify-between mt-4">
                            <button
                                onClick={handleAddEvent}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                            >
                                Add Event
                            </button>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="bg-gray-300 text-black px-4 py-2 rounded-lg hover:bg-gray-400 transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EventPage;