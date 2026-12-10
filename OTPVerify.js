import http from 'k6/http';
import {check} from 'k6';
import {login} from './login.js';
import {config} from "./Environment/Config.js";

export  function Verification(){

const New=login();
const payload=JSON.stringify({
    
   
    "code": New.code,
    
    "channel": "EMAIL",
     "email": New.email,
     //"userId":New.userID,
     "purpose": "LOGIN"

});
const params={headers:{
                'Content-Type': 'application/json'
},
tags: {
                name: "Verification"
            }

};

    const res=http.post(`${config.baseUrl}auth/verify-otp`,payload,params);
    check(res, {
        'OTP Verification Passed': (res) => res.status ==200,
    });
    console.log(res.body);
    const body=res.json();
    return {
    token: body.token,
    email: New.email

    }
    
}