import React, { useEffect, useState } from 'react';
import { Briefcase, Bookmark, Calendar, Award } from 'lucide-react';
import API from '../../services/api';
import ApplicationPipeline from '../../components/dashboard/ApplicationPipeline';

const CandidateDashboard = () => {
    const [pipelineStats, setPipelineStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await API.get('/applications/my');
                setPipelineStats(response.data.pipelineStats || {});
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    // Calculate Total Applications
    const totalApplications = [
        'Applied',
        'UnderReview',
        'Shortlisted',
        'Interview',
        'Selected',
        'Rejected'
    ].reduce((total, status) => {
        return total + (Number(pipelineStats[status]) || 0);
    }, 0);

    return (
        <div className='space-y-6 p-6'>
            {/* Overview Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center rounded-xl bg-white p-5 shadow-card border border-slate-100">
                    <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                        <Briefcase className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                        <p className="text-xs font-medium text-slate-500">Total Applied</p>
                        <h4 className="text-2xl font-bold text-slate-800">
                            {loading ? '...' : totalApplications}
                        </h4>
                    </div>
                </div>

                <div className="flex items-center rounded-xl bg-white p-5 shadow-card border border-slate-100">
                    <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
                        <Bookmark className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                        <p className="text-xs font-medium text-slate-500">Shortlisted</p>
                        <h4 className="text-2xl font-bold text-slate-800">
                            {loading ? '...' : Number(pipelineStats.Shortlisted) || 0}
                        </h4>
                    </div>
                </div>

                <div className="flex items-center rounded-xl bg-white p-5 shadow-card border border-slate-100">
                    <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                        <Calendar className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                        <p className="text-xs font-medium text-slate-500">Interviews Scheduled</p>
                        <h4 className="text-2xl font-bold text-slate-800">
                            {loading ? '...' : Number(pipelineStats.Interview) || 0}
                        </h4>
                    </div>
                </div>

                <div className="flex items-center rounded-xl bg-white p-5 shadow-card border border-slate-100">
                    <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
                        <Award className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                        <p className="text-xs font-medium text-slate-500">Offers Selected</p>
                        <h4 className="text-2xl font-bold text-slate-800">
                            {loading ? '...' : Number(pipelineStats.Selected) || 0}
                        </h4>
                    </div>
                </div>
            </div>

            {/* Application Status Pipeline Components */}
            {loading ? (
                <div className="h-40 w-full animate-pulse rounded-xl bg-slate-200"></div>
            ) : (
                <ApplicationPipeline stats={pipelineStats} />
            )}
        </div>
    );
};

export default CandidateDashboard;