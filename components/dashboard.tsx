"use client";

import { salesData } from "../data/salesData";

export default function Dashboard() {
    return (
        <div className="mx-auto max-w-6xl p-8">
            <h2 className="mb-6 text-3xl font-bold">Sales Dashboard</h2>

            <div className="rounded-lg bg-white p-6 shadow">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b">
                            <th className="p-3 text-left">Year</th>
                            <th className="p-3 text-left">Sales (£)</th>
                        </tr>
                    </thead>

                    <tbody>
                        {salesData.map((item) => (
                            <tr key={item.year} className="border-b">
                                <td className="p-3">{item.year}</td>
                                <td className="p-3">{item.sales.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}