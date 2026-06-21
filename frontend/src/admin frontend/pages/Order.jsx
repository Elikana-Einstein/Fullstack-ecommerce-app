import OrderModal from "../components/OrderModal";
import CustomerModal from "../components/CustomerModal";
import { useState } from "react";


const Order = () => {


const [selectedOrder,setSelectedOrder] = useState(null);

const [selectedCustomer,setSelectedCustomer] = useState(null);



const [orders,setOrders] = useState([

{
order_id:1001,
customer:{
first_name:"John",
last_name:"Doe",
phone_no:"0712345678",
street_address:"Westlands Road",
city:"Nairobi",
state:"Nairobi",
zip_code:"00100",
note:"Call before delivery"
},

order_date:"20 June 2026",

status:"Pending",


items:[

{
item_id:1,
name:"Nike Shoes",
image:"https://via.placeholder.com/100",
quantity:2,
size:"42"
},

{
item_id:2,
name:"Black Hoodie",
image:"https://via.placeholder.com/100",
quantity:1,
size:"L"
}

]

}

]);



const changeStatus=(id,status)=>{

setOrders(prev=>

prev.map(order=>

order.order_id===id

?

{...order,status}

:

order

)

)

}





return (

<div className="p-5">


<h1 className="text-3xl font-bold mb-6">
Orders
</h1>



<div className="bg-white rounded-xl shadow overflow-hidden">


{
orders.map(order=>(


<div
key={order.order_id}
onClick={()=>setSelectedOrder(order)}

className="grid grid-cols-1 md:grid-cols-5 items-center gap-4 p-4 border-b hover:bg-gray-50 cursor-pointer"
>


<div>
<p className="text-sm text-gray-500">
Order ID
</p>

<p className="font-semibold">
#{order.order_id}
</p>
</div>



<div>

<p className="text-sm text-gray-500">
Customer
</p>

<p>
{order.customer.first_name} {order.customer.last_name}
</p>

</div>



<div>

<p className="text-sm text-gray-500">
Date
</p>

<p>
{order.order_date}
</p>

</div>



<div className="md:col-span-2">


<select

onClick={(e)=>e.stopPropagation()}

value={order.status}

onChange={(e)=>
changeStatus(
order.order_id,
e.target.value
)
}

className="border rounded-lg px-3 py-2 w-full"

>


<option>
Pending
</option>

<option>
Processing
</option>

<option>
Shipped
</option>

<option>
Delivered
</option>

<option>
Cancelled
</option>


</select>


</div>



</div>


))

}


</div>



<OrderModal

order={selectedOrder}

onClose={()=>setSelectedOrder(null)}

onCustomerClick={(customer)=>{

setSelectedCustomer(customer)

}}

/>



<CustomerModal

customer={selectedCustomer}

onClose={()=>setSelectedCustomer(null)}

/>



</div>

)


}


export default Order;