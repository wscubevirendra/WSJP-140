
import { useState } from "react";
import {
    FiMoreVertical,
    FiUser
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";
import Action from "../components/Action";
import PageHeader from "../components/PageHeader";
import TableSkeleton from "../components/TableSkeleton";
import ErrorPage from "./ErrorPage";
import StatusUpdate from "../components/StatusUpdate";
import useUsers from "../hooks/useUsers";

function UserList() {
    const navigate = useNavigate();

    const [activeMenu, setActiveMenu] = useState(null);

    const { loading, error, data } = useUsers();
    console.log(data)



    if (loading) {
        return <TableSkeleton />;
    }

    if (error != null) {
        return <ErrorPage />;
    }

    return (
        <div className="min-h-screen bg-[#f5f5f5] p-6">

            <PageHeader title="User List" />

            <div className="w-full rounded-2xl border border-gray-200 bg-white">

                {/* Header */}
                <div className="border-b border-gray-200 p-4">

                    <h2 className="text-lg font-semibold text-gray-800">
                        All Users
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your registered users
                    </p>

                </div>

                {/* User Table */}
                <div className="overflow-x-auto p-1">

                    <table className="w-full min-w-[1000px] text-left">

                        {/* Table Header */}
                        <thead>
                            <tr className="border-b border-gray-200 text-sm text-gray-700">

                                <th className="px-6 py-5 font-medium">
                                    User Name
                                </th>

                                <th className="px-4 py-5 font-medium">
                                    Email
                                </th>

                                <th className="px-4 py-5 font-medium">
                                    Role
                                </th>

                                <th className="px-4 py-5 font-medium">
                                    Account Created
                                </th>

                                <th className="px-4 py-5 font-medium">
                                    Status
                                </th>

                                <th className="px-4 py-5 text-center font-medium">
                                    Action
                                </th>

                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>

                            {data.length > 0 ? (

                                data.map((user) => (

                                    <tr
                                        key={user._id}
                                        className="border-b border-gray-200 transition hover:bg-gray-50"
                                    >

                                        {/* Name */}
                                        <td className="px-6 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                                                    <FiUser size={20} />
                                                </div>

                                                <span className="text-sm font-semibold text-gray-800">
                                                    {user.name}
                                                </span>

                                            </div>

                                        </td>

                                        {/* Email */}
                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {user.email}
                                        </td>

                                        {/* Role */}
                                        <td className="px-4 py-4">

                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                                user.role === "superadmin"
                                                    ? "bg-purple-100 text-purple-700"
                                                    : user.role === "admin"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-gray-100 text-gray-700"
                                            }`}>
                                                {user.role}
                                            </span>

                                        </td>

                                        {/* Account Created */}
                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {new Date(user.createdAt).toLocaleDateString("en-IN")}
                                        </td>

                                        {/* Status */}
                                        <td className="px-4 py-4">

                                            <StatusUpdate
                                                status={user.status}
                                                module={`user/status-update/${user._id}`}
                                            />

                                        </td>

                                        {/* Action */}
                                        <td className="relative px-4 py-4 text-center">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setActiveMenu(
                                                        activeMenu === user._id
                                                            ? null
                                                            : user._id
                                                    )
                                                }
                                                className="rounded-lg p-2 transition hover:bg-gray-100"
                                            >
                                                <FiMoreVertical size={22} />
                                            </button>

                                            {activeMenu === user._id && (

                                                <Action
                                                    onEdit={() => {
                                                        navigate(`/admin/user/edit/${user._id}`);
                                                        setActiveMenu(null);
                                                    }}
                                                    module={`user/delete/${user._id}`}
                                                />

                                            )}

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="py-10 text-center text-sm text-gray-500"
                                    >
                                        No users available
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default UserList;
