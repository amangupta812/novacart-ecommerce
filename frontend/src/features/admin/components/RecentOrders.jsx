import React from 'react';

const RecentOrders = ({ orders }) => {
    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white">Recent Orders</h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-gray-400">
                    <thead className="bg-gray-700/50 text-gray-300 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Order ID</th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {orders?.map((order) => (
                            <tr key={order._id} className="hover:bg-gray-700/30 transition-colors">
                                <td className="px-6 py-4 font-medium text-white">#{order._id.substring(0, 8)}</td>
                                <td className="px-6 py-4">{order.user?.name || 'Unknown'}</td>
                                <td className="px-6 py-4 text-white">${order.totalAmount}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.orderStatus === 'delivered' ? 'bg-green-500/20 text-green-400' :
                                            order.orderStatus === 'shipped' ? 'bg-blue-500/20 text-blue-400' :
                                                'bg-yellow-500/20 text-yellow-400'
                                        }`}>
                                        {order.orderStatus}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RecentOrders;
