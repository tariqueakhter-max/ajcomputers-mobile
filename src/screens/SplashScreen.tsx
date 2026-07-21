import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import UpdateDialog from "../components/UpdateDialog";

import {
  checkForUpdates,
} from "../services/updateService";


type Props = {
  onFinished?: () => void;
};

export default function SplashScreen({
  onFinished,
}: Props) {


  const [update,setUpdate]=
    useState<any>(null);

  const [visible,setVisible]=
    useState(false);

useEffect(() => {

  check();

}, []);


async function check(){

  try{

    const result =
      await checkForUpdates(
        "customer"
      );

if (result.hasUpdate) {

  setUpdate(result);

  setVisible(true);

} else {

  setTimeout(() => {

    onFinished?.();

  }, 2000);

}


} catch (e) {

  console.log(e);

  setTimeout(() => {

    onFinished?.();

  }, 1000);

}


}


return (
  <>
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>
          AJCOMPUTERS
        </Text>

        <Text style={styles.tagline}>
          Cable & Broadband Services
        </Text>
      </View>

      <ActivityIndicator
        size="large"
        color="#D4AF37"
      />

      <Text style={styles.loading}>
        Starting your broadband experience...
      </Text>
    </View>

    <UpdateDialog
      visible={visible}
      currentVersion={update?.currentVersion ?? ""}
      latestVersion={update?.latestVersion ?? ""}
      changelog={update?.changelog ?? ""}
      apkUrl={update?.apkUrl ?? ""}
      forceUpdate={update?.forceUpdate ?? false}
      onClose={() => {

  setVisible(false);

  onFinished?.();

}}

    />
  </>
);


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050D23",
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 60,
  },

  logo: {
    color: "#D4AF37",
    fontSize: 38,
    fontWeight: "900",
    letterSpacing: 2,
  },

  tagline: {
    color: "#AAB4D6",
    marginTop: 12,
    fontSize: 15,
  },

  loading: {
    color: "#AAB4D6",
    marginTop: 20,
    fontSize: 14,
  },
});