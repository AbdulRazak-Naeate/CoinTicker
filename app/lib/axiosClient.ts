import axios from 'axios'
axios.defaults.withCredentials = true;


const backendURL = process.env.NEXT_PUBLIC_SERVER_URL || '';

if (!backendURL) {
    console.log("backendURL", backendURL);

  throw new Error('Please define the SERVER_URL environment variable');
}
const axiosClient = axios.create({ baseURL: `${backendURL}`, timeout: 25000, withCredentials: true });
const axiosClientforCreateProduct = axios.create({ baseURL: `${backendURL}`, timeout: 35000, withCredentials: true });
const axiosPiClient = axios.create({ baseURL: `${backendURL}`, timeout: 25000, withCredentials: true });
const axiosPiWidrawClient = axios.create({ baseURL: `${backendURL}`, timeout: 35000, withCredentials: true });

const config = {headers: {'Content-Type': 'application/json', 'Access-Control-Allow-Origin' : '*'}};

export  {axiosClient,axiosPiClient,axiosPiWidrawClient,axiosClientforCreateProduct,config}