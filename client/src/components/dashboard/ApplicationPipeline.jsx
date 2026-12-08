import React from "react";

const pipelineStages = [
    { key: 'Applied', label: 'Applied', color: 'bg-blue-500' },
    { key: 'UnderReview', label: 'Under Review', color: 'bg-yellow-500' },
    { key: 'Shortlisted', label: 'Shortlisted', color: 'bg-purple-500' },
    { key: 'Interview', label: 'Interview', color: 'bg-indigo-500' },
    { key: 'Selected', label: 'Selected', color: 'bg-green-500' },
    { key: 'Rejected', label: 'Rejected', color: 'bg-red-500' },
];

const ApplicationPipeline = ({ stats = {} }) => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="mb-4 text-lg font-semibold text-slate-800">Application Pipeline Status</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {pipelineStages.map((stage) => {
                    const count = Number(stats[stage.key]) || 0;
                    return (
                        <div key={stage.key} className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-4 transition-all hover:border-slate-300">
                            <span className={`mb-2 inline-block h-3 w-3 rounded-full ${stage.color}`}></span>
                            <span className="text-2xl font-bold text-slate-900">{count}</span>
                            <span className="text-xs font-medium text-slate-500">{stage.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ApplicationPipeline;