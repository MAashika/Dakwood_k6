const ENV=__ENV.ENV||"Dev";
const environments={
    Dev:{
        baseUrl:"https://api.dakwood.webbazaardevelopment.com/api/v1/"
    },
};
export const config=environments[ENV];