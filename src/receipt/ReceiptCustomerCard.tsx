import React from "react";
import { Alert } from "react-native";

import ActionButton from "../components/ActionButton";
import { clearCustomer } from "../services/storageService";

type Props = {
  onLogout: () => void;
};

export default function LogoutCard({
  onLogout,
}: Props) {

  function handleLogout() {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await clearCustomer();
            onLogout();
          },
        },
      ]
    );
  }

  return (
    <ActionButton
      title="Logout"
      onPress={handleLogout}
    />
  );
}