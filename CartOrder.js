import http from 'k6/http';
import {check} from 'k6';
import {cart} from './Cart.js';
import{Verification} from './OTPVerify.js';
import{Add} from './address.js';
export { handleSummary } from './report.js';
import {config} from "./Environment/Config.js"
import { thresholds } from './Environment/threshold.js';
export const options = {
       
            // stages: [
        // { duration: '1m', target: 10 },
        // { duration: '1m', target: 25 },
        // { duration: '1m', target: 50 },
        // { duration: '1m', target: 75 },
        // { duration: '1m', target: 100 },
        // { duration: '1m', target: 0 }
        // ],
        stages: [
        { duration: '1m', target: 10 },
        { duration: '2m', target: 25 },
        { duration: '2m', target: 50 },
        { duration: '1m', target: 0 },
    ],
    

       thresholds
};

export default function (){
    const auth=Verification();
    const token=auth.token;
    
    const CARTID=cart(token);
    const ADD=Add(token);
    const payload=JSON.stringify({
        
    "cartId": CARTID,
    "paymentType": "COD",
    "addressId": ADD.AddID,
    "email":auth.email
    
}
    );
    
    const params = {
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    },
    tags: {
                name: "Checkout"
            }
};
    const res=http.post(`${config.baseUrl}order/create`,payload,params);
    check(res, {
        'Order was placed': (res) => res.status ==200,
    });
    console.log(res.body);
   
}

