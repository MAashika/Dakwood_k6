import http from 'k6/http';
import {check} from 'k6';
import {config} from "./Environment/Config.js";


export  function Products (token){
     const payload=JSON.stringify({
        
    "selectedCategory": []

     });
    const params = {
    headers: {
        'Content-Type': 'application/json',
         'Authorization': `Bearer ${token}`
    },
    tags: {
                name: "products"
            }
};
    const res=http.post(`${config.baseUrl}products/get-all`,payload,params);
    check(res, {
        'Products are Received': (res) => res.status ==200,
    });
    console.log(res.body);
    const body=res.json();
    const ID=body.data[4].id;
    return ID
        
    
    
}

