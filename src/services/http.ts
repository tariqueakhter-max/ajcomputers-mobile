import { API } from "../config/api";

export async function GET(url:string){

const controller=new AbortController();

const timer=setTimeout(()=>{

controller.abort();

},API.TIMEOUT);

try{

const response=await fetch(url,{

headers:{

apikey:API.SUPABASE_KEY,

Authorization:`Bearer ${API.SUPABASE_KEY}`,

},

signal:controller.signal,

});

clearTimeout(timer);

return await response.json();

}catch(e){

clearTimeout(timer);

throw e;

}

}

export async function POST(

url:string,

body:any

){

const response=await fetch(url,{

method:"POST",

headers:{

apikey:API.SUPABASE_KEY,

Authorization:`Bearer ${API.SUPABASE_KEY}`,

"Content-Type":"application/json",

},

body:JSON.stringify(body),

});

return await response.json();

}