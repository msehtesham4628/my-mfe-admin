import React, { useEffect, useState } from 'react';
import './index.css';

interface AdminDashboardProps {
    token: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ token }) => {
    const [data, setData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!token) return;

        fetch('http://localhost:4000/api/admin/data', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch admin data');
                return res.json();
            })
            .then((data) => setData(data))
            .catch((err) => setError(err.message));
    }, [token]);

    return (
        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="px-4 py-5 sm:px-6 bg-red-50 dark:bg-red-900/20 border-b border-red-100 dark:border-red-900/30">
                <h3 className="text-lg leading-6 font-medium text-red-800 dark:text-red-200">
                    Admin Dashboard (MFE-A)
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-red-600 dark:text-red-300">
                    Restricted access area.
                </p>
            </div>
            <div className="px-4 py-5 sm:p-6">
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                {data ? (
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="bg-gray-50 dark:bg-gray-700 overflow-hidden shadow rounded-lg">
                                <div className="px-4 py-5 sm:p-6">
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Users</dt>
                                    <dd className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">{data.stats?.users}</dd>
                                </div>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-700 overflow-hidden shadow rounded-lg">
                                <div className="px-4 py-5 sm:p-6">
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Revenue</dt>
                                    <dd className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">${data.stats?.revenue}</dd>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4">
                            <h4 className="text-md font-medium text-gray-900 dark:text-white mb-2">Raw Data</h4>
                            <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-md overflow-auto text-xs text-gray-800 dark:text-gray-300">
                                {JSON.stringify(data, null, 2)}
                            </pre>
                        </div>
                    </div>
                ) : (
                    <div className="animate-pulse flex space-x-4">
                        <div className="flex-1 space-y-4 py-1">
                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;

