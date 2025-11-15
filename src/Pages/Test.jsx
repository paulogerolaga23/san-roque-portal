import React from 'react';
import DataTable from 'react-data-table-component';

const RequestHistory = () => {
  const columns = [
    { name: 'Request ID', selector: row => row.id, sortable: true },
    { name: 'Document Type', selector: row => row.type, sortable: true },
    { name: 'Date of Request', selector: row => row.date, sortable: true },
    { name: 'Status', selector: row => row.status, sortable: true },
  ];

  const data = [
    { id: 'REQ001', type: 'Certificate of Residency', date: '2024-10-01', status: 'Approved' },
    { id: 'REQ002', type: 'Certificate of Indigency', date: '2024-10-05', status: 'Pending' },
    { id: 'REQ003', type: 'Barangay Clearance', date: '2024-10-10', status: 'Rejected' },
    { id: 'REQ004', type: 'National ID', date: '2024-10-15', status: 'Approved' },
  ];

  return (
    <div className='h-auto w-auto bg-slate-50 m-4 rounded-lg px-2'>
      <h1 className='p-2 text-2xl font-semibold'>Request History:</h1>
      <hr />
      <div className='p-2'>
        <DataTable
          columns={columns}
          data={data}
          pagination
          highlightOnHover
          striped
          customStyles={{
            headCells: {
              style: {
                fontWeight: 'bold',
                fontSize: '16px',
                backgroundColor: '#f1f5f9',
              },
            },
            cells: {
              style: {
                padding: '12px',
              },
            },
          }}
        />
      </div>

      {/* for login */}
      <div className="flex items-center relative">
          <div className="relative">
            <NotificationsNoneOutlinedIcon className="ml-4 text-gray-400"/>
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              0
            </span>
          </div>
        <Link to='/login'><AccountCircleOutlinedIcon className="ml-4 text-gray-400" /></Link>  
        </div>
    </div>
  );
};

export default RequestHistory;
