import React from "react";

import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

interface Props {

  visible: boolean;

  currentVersion: string;

  latestVersion: string;

  changelog: string;

  apkUrl: string;

  forceUpdate: boolean;

  onClose: () => void;

}

export default function UpdateDialog({

  visible,

  currentVersion,

  latestVersion,

  changelog,

  apkUrl,

  forceUpdate,

  onClose,

}: Props) {

  async function download() {

    await Linking.openURL(apkUrl);

  }

  return (

    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >

      <View style={styles.overlay}>

        <View style={styles.card}>

          <Text style={styles.title}>
            🚀 Update Available
          </Text>

          <Text style={styles.subtitle}>
            A newer version of AJCOMPUTERS is available.
          </Text>

          <View style={styles.versionBox}>

            <Text style={styles.label}>
              Current Version
            </Text>

            <Text style={styles.version}>
              {currentVersion}
            </Text>

            <Text style={styles.label}>
              Latest Version
            </Text>

            <Text style={styles.version}>
              {latestVersion}
            </Text>

          </View>

          <Text style={styles.whatsNew}>
            What's New
          </Text>

          <ScrollView
            style={{
              maxHeight: 160,
            }}
          >

            <Text style={styles.changelog}>
              {changelog}
            </Text>

          </ScrollView>

          <LinearGradient
            colors={[
              "#D4AF37",
              "#B8860B",
            ]}
            style={styles.button}
          >

            <TouchableOpacity
              style={{
                width: "100%",
                alignItems: "center",
              }}
              onPress={download}
            >

              <Text style={styles.buttonText}>
                Download Update
              </Text>

            </TouchableOpacity>

          </LinearGradient>

          {!forceUpdate && (

            <TouchableOpacity
              onPress={onClose}
            >

              <Text style={styles.later}>
                Later
              </Text>

            </TouchableOpacity>

          )}

        </View>

      </View>

    </Modal>

  );

}

const styles = StyleSheet.create({

overlay:{

flex:1,

backgroundColor:"rgba(0,0,0,0.65)",

justifyContent:"center",

alignItems:"center",

padding:24,

},

card:{

backgroundColor:"#071126",

width:"100%",

borderRadius:28,

padding:24,

},

title:{

color:"#D4AF37",

fontSize:24,

fontWeight:"800",

textAlign:"center",

},

subtitle:{

color:"#AAB4D6",

textAlign:"center",

marginTop:8,

marginBottom:20,

},

versionBox:{

backgroundColor:"#0C1832",

padding:16,

borderRadius:18,

marginBottom:20,

},

label:{

color:"#8FA2D3",

fontSize:13,

marginTop:6,

},

version:{

color:"#FFF",

fontSize:18,

fontWeight:"700",

},

whatsNew:{

color:"#D4AF37",

fontWeight:"700",

fontSize:16,

marginBottom:10,

},

changelog:{

color:"#E4E8F2",

lineHeight:22,

},

button:{

marginTop:22,

borderRadius:18,

paddingVertical:16,

},

buttonText:{

color:"#FFF",

fontWeight:"800",

fontSize:16,

},

later:{

textAlign:"center",

marginTop:18,

color:"#8FA2D3",

fontWeight:"700",

},

});