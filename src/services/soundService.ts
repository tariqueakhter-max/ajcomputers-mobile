import {
Audio,
} from "expo-av";

import Logger from "./logger";

let sound:any;

export async function playSuccess(){

try{

sound=
new Audio.Sound();

await sound.loadAsync(

require("../assets/sounds/success.mp3")

);

await sound.playAsync();

}catch(e){

Logger.warn("SOUND", e);

}

}
