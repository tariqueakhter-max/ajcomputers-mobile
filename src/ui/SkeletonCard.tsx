import React from "react";

import {
View,
StyleSheet,
} from "react-native";

export default function SkeletonCard({
  lines = 3,
  height = 16,
}:{
  lines?: number;
  height?: number;
}){

return(

<View style={styles.card}>

<View style={styles.line1}/>

{Array.from({
  length: lines - 1,
}).map((_, index) => (

  <View
    key={index}
    style={[
      styles.line,
      {
        height,
        width:
          index % 2 === 0
            ? "100%"
            : "70%",
      },
    ]}
  />

))}

</View>


);

}

const styles=StyleSheet.create({

card:{

backgroundColor:"#101A3A",

padding:20,

borderRadius:20,

marginBottom:16,

},

line1:{

height:22,

width:"55%",

backgroundColor:"#233255",

borderRadius:8,

},

line:{
  marginTop:12,
  backgroundColor:"#233255",
  borderRadius:8,
},


});