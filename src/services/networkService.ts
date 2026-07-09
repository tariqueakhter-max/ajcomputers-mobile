import NetInfo from "@react-native-community/netinfo";

export async function isOnline(){

const state=

await NetInfo.fetch();

return !!state.isConnected;

}

export function listenNetwork(

callback:(

online:boolean

)=>void

){

return NetInfo.addEventListener(

state=>{

callback(

!!state.isConnected

);

}

);

}