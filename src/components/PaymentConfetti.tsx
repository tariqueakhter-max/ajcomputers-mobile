import React from "react";

import ConfettiCannon
from "react-native-confetti-cannon";

export default function PaymentConfetti({

show,

}:any){

if(!show)return null;

return(

<ConfettiCannon

count={180}

origin={{

x:-10,

y:0,

}}

fadeOut

/>

);

}