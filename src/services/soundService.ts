import {
Audio,
} from "expo-av";

let sound:any;

export async function playSuccess(){

try{

sound=
new Audio.Sound();

await sound.loadAsync(

require("../assets/sounds/success.mp3")

);

await sound.playAsync();

}catch{}

}