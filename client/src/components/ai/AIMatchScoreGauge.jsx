import React from "react";
import { Sparkles, CheckCircle2, XCircle } from 'lucide-react';

const AIMatchScoreGauge = ({ matchData = {} }) => {
    const { matchScore =0, matchingSkills = [], missingSkills = [], recommendation = '' } = matchData;

    const numericScore = Number(matchScore);
    const safeMatchScore = Number.isFinite(numericScore)
        ? Math.min(100, Math.max(0, numericScore))
        : 0;

    const validMatchingSkills = Array.isArray(matchingSkills)
        ? matchingSkills
        : [];

    const validMissingSkills = Array.isArray(missingSkills)
        ? missingSkills
        : [];

    // Progress Bar Stroke Math
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (safeMatchScore / 100) * circumference;

    return (
        <div className="rounded-xl border border-accent-100 bg-gradient-to-br from-white to-purple-50/40 p-6 shadow-card">
            <div className="flex items-center space-x-2 text-accent-600">
                <Sparkles className="h-4 w-5 animate-pulse" />
                <h3 className="font-semibold">AI Match Score Analysis</h3>
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-6 md:flex-row">
                {/* SVG Circle Meter */}
                <div className="relative flex items-center justify-center">
                    <svg className="h-28 w-28 -rotate-90 transform" viewBox="0 0 112 112" role="img" aria-label={`AI match score: ${Math.round(safeMatchScore)} percent`}>
                        <circle cx="56" cy="56" r={radius} stroke="currentColor" strokeWidth="8" className="text-slate-100" fill="transparent" />
                        <circle cx="56" cy="56" r={radius} stroke="currentColor" strokeWidth="8" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" className="text-accent-600 transition-all duration-1000 ease-out" fill="transparent" />
                    </svg>
                    <span className="absolute text-xl font-extrabold text-slate-800">{Math.round(safeMatchScore)}%</span>
                </div>

                {/* Skills Breakdown */}
                <div className="flex-1 space-y-4">
                    {/* Matching Skills */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Matching Skills</h4>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                            {validMatchingSkills.map((skill, index) => (
                                <span key={`${skill}-${index}`} className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                                    <CheckCircle2 className="mr-1 h-3 w-3" /> {skill}
                                </span>
                            ))}

                            {validMatchingSkills.length === 0 && (
                                <span className="text-xs text-slate-400">No matching skills found.</span>
                            )}
                        </div>
                    </div>
                    
                    {/* Missing Skills */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Missing Skills</h4>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                            {validMissingSkills.map((skill, index) => (
                                <span key={`${skill}-${index}`} className="inline-flex items-center rounded-md bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-600/20">
                                <XCircle className="mr-1 h-3 w-3" /> {skill}
                                </span>
                            ))}

                            {validMissingSkills.length === 0 && (
                                <span className="text-xs text-slate-400">No missing skills found.</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Recommendation */}
            {recommendation && (
                <div className="mt-4 rounded-lg bg-purple-100/50 p-3 text-xs text-purple-900">
                    <strong>AI Verdict:</strong> {recommendation}
                </div>
            )}
        </div>
    );
};

export default AIMatchScoreGauge;