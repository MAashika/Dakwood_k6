import http from 'k6/http';
import {check} from 'k6';
//import {Verification} from './OTPVerify.js';
import {config} from "./Environment/Config.js";

export function Add (token){

const payload=JSON.stringify({
    
   
    
    "fullName": "ajin",
    "lastName": "ajin",
    "phone": "523134562",
    "buildingName": "khalifa",
    "apartmentNo": "423d",
    "unitNo": "7363",
    "street": "hduebdie",
    "area": "duwdwd",
    "emirate": "ee23e3e",
    "country": "Dubai",
    "landMark": "northen street near",
    "isDefault": true

});
const params={headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
} ,
tags: {
                name: "Address"
            }

};

    const res=http.post(`${config.baseUrl}address/create`,payload,params);
    check(res, {
        'Address Created': (res) => res.status ==201,
    });
    console.log(res.body);
    const body=res.json();
    
return {
    AddID: body.data.id
};

   
    
    
}