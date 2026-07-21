import React, {
createContext,
useContext,
useState,
useRef,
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

const timerRef =
useRef<ReturnType<typeof setTimeout> | null>(null);

function showToast(

msg:string,

toastType:ToastType="success"

){

setMessage(msg);

setType(toastType);

if (timerRef.current) {
  clearTimeout(timerRef.current);
}

setVisible(true);

timerRef.current = setTimeout(() => {
  setVisible(false);
}, 2500);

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