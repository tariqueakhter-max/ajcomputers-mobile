import React, { useState } from "react";
import ActionButton from "../components/ActionButton";
import LogoutConfirmModal from "../components/LogoutConfirmModal";
import { clearCustomer } from "../services/storageService";

type Props = {
  onLogout: () => void;
};

export default function LogoutCard({
  onLogout,
}: Props) {

const [showLogoutModal, setShowLogoutModal] =
  useState(false);

  
async function confirmLogout() {

  setShowLogoutModal(false);

  await clearCustomer();

  onLogout();

}


  return (
  <>
    <ActionButton
      title="Logout"
      onPress={() =>
        setShowLogoutModal(true)
      }
    />

    <LogoutConfirmModal
      visible={showLogoutModal}
      onCancel={() =>
        setShowLogoutModal(false)
      }
      onConfirm={confirmLogout}
    />
  </>
);

}