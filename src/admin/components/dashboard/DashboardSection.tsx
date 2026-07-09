import React from "react";
import {
  View,
  StyleSheet,
} from "react-native";

type Props = {
  children: React.ReactNode;
};

export default function DashboardSection({
  children,
}: Props) {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({

  container: {

    marginHorizontal:16,

    marginBottom:12,

    backgroundColor:"#111827",

    borderRadius:18,

    padding:12,

    borderWidth:1,

    borderColor:"#24364E",

    shadowColor:"#000",

    shadowOpacity:0.22,

    shadowRadius:10,

    shadowOffset:{
      width:0,
      height:5,
    },

    elevation:6,
  },

});