import Logger from "./logger";

export function handleError(error:any){

Logger.error(

"GLOBAL",

error

);

if(error?.message){

return error.message;

}

return "Unknown Error";

}