export const thresholds = {
    'http_req_duration{name:login}': ["p(95)<3000", "p(99)<5000"],
    'http_req_duration{name:Verification}': ["p(95)<1000", "p(99)<2000"],
    'http_req_duration{name:products}': ["p(95)<1500", "p(99)<3000"],
    'http_req_duration{name:Address}': ['p(95)<1000',"p(99)<2000"],
    'http_req_duration{name:Cart}': ["p(95)<1000", "p(99)<2000"],
    'http_req_duration{name:Checkout}': ["p(95)<5000", "p(99)<8000"],
    'http_req_failed': ['rate<0.01']
};