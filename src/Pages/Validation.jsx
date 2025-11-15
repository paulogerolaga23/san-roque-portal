import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';

const Validation = () => {
    const { documentID } = useParams();
    const [status, setStatus] = useState(null);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const validateDocument = async () => {
            try {
                const response = await axios.get(`http://localhost/portal-backend/validateDocument.php?documentID=${documentID}`);
                setStatus(response.data.status);
                setMessage(response.data.message);
            } catch (error) {
                console.error("Error validating document:", error);
            }
        };
        validateDocument();
    }, [documentID]);

    return (
        <section className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="p-8 bg-white rounded shadow-lg text-center w-full max-w-md">
                {status === "found" && message && (
                    <div>
                        {message == 'The document is valid and requested by a verified user.' && 
                            <div>
                                <h1 className='text-green-600 font-semibold'>
                                    <VerifiedOutlinedIcon style={{ fontSize: '48px' }} /> 
                                </h1>
                                <p className='text-green-600 text-lg font-semibold'>{message}</p>
                            </div>
                        }
                        {message == 'The document is requested using the portal however the account is not yet verified by the system.' && 
                            <div>
                                <h1 className='text-yellow-600 text-5xl font-semibold'>
                                    <WarningAmberOutlinedIcon style={{ fontSize: '48px' }} /> 
                                </h1>
                                <p className='text-yellow-600 text-lg font-semibold'>{message}</p>
                            </div>
                        }
                    </div>
                        
                    
                )}
                {status === "not_found" && (
                    <div>
                         <h1 className='text-red-600 text-5xl font-semibold'>
                                    <ErrorOutlineOutlinedIcon style={{ fontSize: '48px' }} /> 
                                </h1>
                        <p className="text-red-600 text-lg font-semibold"> No document found; This document is not valid.</p>
                    </div>
                )}
                {!status && (
                    <p className="text-gray-500 text-lg font-semibold">
                        Checking document validity...
                    </p>
                )}
            </div>
        </section>
    );
};

export default Validation;
