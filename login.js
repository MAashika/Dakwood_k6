import http from 'k6/http';
import {check} from 'k6';
import { SharedArray } from 'k6/data';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';
import {config} from "./Environment/Config.js";

const users = new SharedArray('users', function () {
    return papaparse.parse(open('./users.csv'), {
        header: true
    }).data;
});



const params={headers:{
                'Content-Type': 'application/json'
},
tags: {
                name: "login"
            }

};
export  function login(){
     const user = users[(__VU - 1) % users.length];
     const payload=JSON.stringify({
     //name:"test",
     email:user.email
});
    const res=http.post(`${config.baseUrl}auth/login`,payload,params);
    check(res, {
        'Login Passed': (res) => res.status ==201,
    });
    console.log(res.body);
    const body=res.json();
    return{
          code:body.data.otp.code,
          userID:body.data.otp.userId,
          email: user.email
    }
}