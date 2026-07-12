import React from 'react'
import './Orders.css'
import { useState, useEffect } from 'react'
import axios from 'axios'
import {toast} from 'react-toastify'
import {assets} from '../../assets/assets'

const Orders = ({url}) => {

  const [orders, setOrders] = useState([])

  const fetchAllOrders = async () => {
  try {
    const response = await axios.get(url + "/api/order/list");

    if (response.data.success) {
      setOrders(response.data.data);
      console.log(response.data.data);
    } else {
      toast.error("Error while fetching orders");
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};

 const statusHandler = async (event, orderId) => {
    const responce = await axios.post(url + "/api/order/status", {
      orderId: orderId,
      status: event.target.value
    });
    if(responce.data.success){
      await fetchAllOrders(); 
    }
 }

  useEffect(() => {
    fetchAllOrders();
  }, []);

 return (
  <div className="order add">
    <h3>Orders Page</h3>

    <div className="order-list">
      {orders.map((order, index) => (
        <div className="order-item" key={index}>
          <img src={assets.parcel_icon} alt="" />

          <div>
            <p className="order-item-food">
              {order.items.map((item, index) => {
                if (index === order.items.length - 1) {
                  return item.name + " x " + item.quantity;
                } else {
                  return item.name + " x " + item.quantity + ", ";
                }
              })}
            </p>
            <p className="order-item-name">{order.address.firstName+" "+order.address.lastName}</p>
            <div className="order-item-address">
              <p>{order.address.street}</p>
              <p>{order.address.city +", "+order.address.state+", "+order.address.country+" "+order.address.zipCode}</p>
            </div>
            <p className="order-item-phone">{order.address.phone}</p>
          </div>
            <p>Items : {order.items.length}</p>
            <p>${order.amount}</p>
            <select onChange={(event)=>statusHandler(event, order._id)} value={order.status}>
              <option value="Food Processing">Food Processing</option>
              <option value="Out for Delivery" >Out for Delivery</option>
              <option value="Delivered" >Delivered</option>
              <option value="Cancelled" >Cancelled</option>
            </select>
        </div>
      ))}
    </div>
  </div>
);
}
export default Orders
