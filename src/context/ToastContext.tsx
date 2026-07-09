import React, {
createContext,
useContext,
useState,
ReactNode,
} from "react";

import Toast from "../ui/Toast";

type ToastType =
"success"
|"error"
|"info";

type ToastContextType={

showToast:(

message:string,

type?:ToastType

)=>void;

};

const Context=
createContext<ToastContextType>(
{} as ToastContextType
);

export function ToastProvider({

children,

}:{

children:ReactNode;

}){

const[
visible,
setVisible
]=useState(false);

const[
message,
setMessage
]=useState("");

const[
type,
setType
]=useState<ToastType>(
"success"
);

function showToast(

msg:string,

toastType:ToastType="success"

){

setMessage(msg);

setType(toastType);

setVisible(true);

setTimeout(()=>{

setVisible(false);

},2500);

}

return(

<Context.Provider
value={{
showToast,
}}
>

{children}

<Toast
visible={visible}
message={message}
type={type}
/>

</Context.Provider>

);

}

export function useToast(){

return useContext(Context);

}