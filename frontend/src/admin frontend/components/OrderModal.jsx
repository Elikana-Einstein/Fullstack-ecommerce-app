
const OrderModal = ({ order, onClose, onCustomerClick }) => {
    if (!order) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

            <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl p-6 relative">

                <button
                    onClick={onClose}
                    className="absolute right-5 top-4 text-gray-500 hover:text-black text-xl"
                >
                    ✕
                </button>


                <h2 className="text-2xl font-bold mb-5">
                    Order #{order.order_id}
                </h2>


                <div className="space-y-4 max-h-[60vh] overflow-y-auto">

                    {order.items.map((item)=>(
                        <div
                            key={item.item_id}
                            className="flex items-center gap-4 border rounded-xl p-3"
                        >

                            <img
                                src={item.image}
                                className="w-20 h-20 rounded-lg object-cover"
                            />


                            <div className="flex-1">

                                <h3 className="font-semibold">
                                    {item.name}
                                </h3>

                                <p className="text-sm text-gray-500">
                                    Item ID: {item.item_id}
                                </p>

                                <p className="text-sm">
                                    Quantity: {item.quantity}
                                </p>

                                <p className="text-sm">
                                    Size: {item.size}
                                </p>

                            </div>

                        </div>
                    ))}

                </div>


                <button
                    onClick={()=>onCustomerClick(order.customer)}
                    className="mt-6 w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800"
                >
                    View Customer Details
                </button>


            </div>

        </div>
    );
};


export default OrderModal;