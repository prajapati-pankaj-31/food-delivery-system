import React, { useContext, useEffect } from 'react'
import { useSearchParams, useNavigate } from "react-router-dom";
import './Verify.css'
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

function Verify() {

    const [searchParams, setSearchParams] = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");
    const {url} = useContext(StoreContext);
    const nevigate = useNavigate();

    const verifyPayment = async () => {
        const response = await axios.post(url + '/api/order/verify', { success, orderId });
        if(response.data.success){
            nevigate("/myorders");
        }
        else{
            nevigate("/");
        }
    }

    useEffect(()=>{
       verifyPayment();
    }, [])

  return (
    <div className='verify'>
      <div className="spinner"></div>
    </div>
  )
}

export default Verify
