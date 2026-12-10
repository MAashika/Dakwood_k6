import http from 'k6/http';
import {check} from 'k6';
import {Products} from './Getproducts.js';
import {config} from "./Environment/Config.js";
export  function cart (token){
    const ProductID=Products(token);
    const payload=JSON.stringify({
        
    "productId": ProductID,
    "quantity": 2


});
const params={
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        tags: {
                name: "Cart"
            }
    };
    const res=http.post(`${config.baseUrl}cart/add`,payload,params);
    check(res,
        {'Product was added to the Cart':(res)=>res.status==200,});
    console
    const body=res.json();
    console.log(body);
    const CARTID=body.data.cartId;
    return CARTID;
}