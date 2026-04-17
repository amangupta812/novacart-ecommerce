import React from 'react';
import { Trash2, Shield, User } from 'lucide-react';

const UserList = ({ users, handleDeleteUser }) => {
    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white">Registered Users</h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-gray-400">
                    <thead className="bg-gray-700/50 text-gray-300 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">User ID</th>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {users.map((user) => (
                            <tr key={user._id} className="hover:bg-gray-700/30 transition-colors">
                                <td className="px-6 py-4 font-medium text-white">#{user._id.substring(0, 8)}</td>
                                <td className="px-6 py-4 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-gray-300">
                                        <User size={16} />
                                    </div>
                                    {user.name}
                                </td>
                                <td className="px-6 py-4">{user.email}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center w-fit gap-1 ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {user.role === 'admin' && <Shield size={12} />}
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {user.role !== 'admin' && ( // Prevent deleting other admins or self if implemented that way
                                        <button
                                            onClick={() => handleDeleteUser(user._id)}
                                            className="text-red-400 hover:text-red-500 transition-colors p-2 hover:bg-red-500/10 rounded-lg flex items-center gap-2"
                                            title="Delete User"
                                        >
                                            <Trash2 size={18} /> Delete
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserList;
