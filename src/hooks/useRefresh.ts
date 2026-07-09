import {

useState,

} from "react";

export default function useRefresh(){

const[

refreshing,

setRefreshing

]=useState(false);

async function refresh(

callback:()=>Promise<void>

){

setRefreshing(true);

await callback();

setRefreshing(false);

}

return{

refresh,

refreshing,

};

}