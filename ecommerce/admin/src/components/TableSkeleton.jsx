
import React from "react";

export default function TableSkeleton() {
    return (
        <div className="min-h-screen bg-[#f5f5f5] p-6 animate-pulse">

            {/* Page Header */}
            <div className="mb-6">
                <div className="h-7 w-40 rounded-lg bg-gray-200"></div>
            </div>

            <div className="w-full rounded-2xl border border-gray-200 bg-white">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-200 p-4">

                    <div>
                        <div className="h-6 w-36 rounded bg-gray-200"></div>
                        <div className="mt-2 h-4 w-48 rounded bg-gray-100"></div>
                    </div>

                    {/* Add Category Button */}
                    <div className="h-11 w-36 rounded-xl bg-gray-200"></div>

                </div>

                {/* Table */}
                <div className="overflow-x-auto p-1">

                    <table className="w-full min-w-[900px] text-left">

                        {/* Table Header */}
                        <thead>
                            <tr className="border-b border-gray-200">
                                {["Category Name", "Date", "Status", "Action"].map((item) => (
                                    <th key={item} className="px-6 py-5">
                                        <div className="h-4 w-24 rounded bg-gray-200"></div>
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Skeleton Rows */}
                        <tbody>
                            {Array.from({ length: 5 }).map((_, index) => (
                                <tr
                                    key={index}
                                    className="border-b border-gray-200"
                                >

                                    {/* Category Name */}
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-4">

                                            <div className="h-14 w-14 rounded-full bg-gray-200"></div>

                                            <div>
                                                <div className="h-4 w-32 rounded bg-gray-200"></div>
                                            </div>

                                        </div>
                                    </td>

                                    {/* Date */}
                                    <td className="px-4 py-3">
                                        <div className="h-4 w-28 rounded bg-gray-200"></div>
                                    </td>

                                    {/* Status */}
                                    <td className="px-4 py-3">
                                        <div className="h-7 w-20 rounded-full bg-gray-200"></div>
                                    </td>

                                    {/* Action */}
                                    <td className="px-4 py-3">
                                        <div className="mx-auto h-9 w-9 rounded-lg bg-gray-200"></div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

            </div>
        </div>
    );
}
