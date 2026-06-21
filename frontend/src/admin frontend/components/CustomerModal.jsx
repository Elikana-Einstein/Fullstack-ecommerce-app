

const CustomerModal = ({customer,onClose}) => {

    if(!customer) return null;


    return (

        <div className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center px-4">


            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative">


                <button
                    onClick={onClose}
                    className="absolute right-5 top-4 text-gray-500 text-xl"
                >
                    ✕
                </button>


                <h2 className="text-xl font-bold mb-5">
                    Customer Details
                </h2>


                <div className="space-y-3 text-gray-700">


                    <p>
                        <b>Name:</b> {customer.first_name} {customer.last_name}
                    </p>


                    <p>
                        <b>Phone:</b> {customer.phone_no}
                    </p>


                    <p>
                        <b>Address:</b> {customer.street_address}
                    </p>


                    <p>
                        <b>City:</b> {customer.city}
                    </p>


                    <p>
                        <b>State:</b> {customer.state}
                    </p>


                    <p>
                        <b>Zip:</b> {customer.zip_code}
                    </p>


                    {customer.note && (
                        <p>
                            <b>Note:</b> {customer.note}
                        </p>
                    )}


                </div>


            </div>


        </div>

    )
}


export default CustomerModal;