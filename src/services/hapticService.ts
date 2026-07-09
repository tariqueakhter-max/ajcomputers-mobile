import * as Haptics
from "expo-haptics";

export function light(){

Haptics.impactAsync(

Haptics.ImpactFeedbackStyle.Light

);

}

export function medium(){

Haptics.impactAsync(

Haptics.ImpactFeedbackStyle.Medium

);

}

export function heavy(){

Haptics.impactAsync(

Haptics.ImpactFeedbackStyle.Heavy

);

}

export function success(){

Haptics.notificationAsync(

Haptics.NotificationFeedbackType.Success

);

}

export function error(){

Haptics.notificationAsync(

Haptics.NotificationFeedbackType.Error

);

}