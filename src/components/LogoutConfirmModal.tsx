import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type Props = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function LogoutConfirmModal({
  visible,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.card}>

          <Text style={styles.icon}>
            🚪
          </Text>

          <Text style={styles.title}>
            Sign Out
          </Text>

          <Text style={styles.message}>
            Are you sure you want to sign out of your
            AJCOMPUTERS Customer Portal?
          </Text>

          <View style={styles.buttons}>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={onConfirm}
            >
              <Text style={styles.logoutText}>
                Sign Out
              </Text>
            </TouchableOpacity>

          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  card: {
    width: "100%",
    backgroundColor: "#0F1836",
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,.25)",
  },

  icon: {
    fontSize: 54,
    textAlign: "center",
  },

  title: {
    color: "#D4AF37",
    fontSize: 24,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 14,
  },

  message: {
    color: "#B7C3E0",
    textAlign: "center",
    fontSize: 15,
    lineHeight: 24,
    marginTop: 18,
  },

  buttons: {
    flexDirection: "row",
    marginTop: 28,
  },

  cancelButton: {
    flex: 1,
    marginRight: 8,
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D4AF37",
    alignItems: "center",
  },

  logoutButton: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 15,
    borderRadius: 16,
    backgroundColor: "#DC2626",
    alignItems: "center",
  },

  cancelText: {
    color: "#D4AF37",
    fontWeight: "800",
    fontSize: 15,
  },

  logoutText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },

});