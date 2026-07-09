import { APP } from "../config/app";

import React from "react";

import {
  ScrollView,
  Linking,
  StyleSheet,
} from "react-native";

import {
  SupportHeader,
  SupportButton,
  WorkingHoursCard,
} from "../support";

import { COLORS } from "../constants/colors";

export default function SupportScreen() {

  return (

    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 120,
      }}
      showsVerticalScrollIndicator={false}
    >

      <SupportHeader />

      <SupportButton
        icon="📞"
        title="Call Support"
        onPress={() =>
          Linking.openURL(`tel:${APP.SUPPORT_NUMBER}`)
        }
      />

      <SupportButton
        icon="💬"
        title="WhatsApp Support"
        onPress={() =>
          Linking.openURL(
`https://wa.me/${APP.WHATSAPP_NUMBER}`
)

        }
      />

      <SupportButton
        icon="📧"
        title="Email Support"
        onPress={() =>
          Linking.openURL(
`mailto:${APP.SUPPORT_EMAIL}`
)

        }
      />

      <SupportButton
        icon="🌐"
        title="Visit Website"
        onPress={() =>
          Linking.openURL(
APP.WEBSITE
)

        }
      />

      <WorkingHoursCard />

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

});