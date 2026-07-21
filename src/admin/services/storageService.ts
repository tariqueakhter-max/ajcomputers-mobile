import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";

import { supabase } from "../../lib/supabase";

export async function pickAndUploadApk() {
  const result = await DocumentPicker.getDocumentAsync({
    type: "application/vnd.android.package-archive",
    copyToCacheDirectory: true,
  });

  if (result.canceled) {
    return null;
  }

  const file = result.assets[0];

  const base64 = await FileSystem.readAsStringAsync(file.uri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));

  const fileName = `apk/${Date.now()}.apk`;

  const { error } = await supabase.storage
    .from("app-updates")
    .upload(fileName, bytes, {
      contentType: "application/vnd.android.package-archive",
      upsert: true,
    });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage
    .from("app-updates")
    .getPublicUrl(fileName);

  return data.publicUrl;
}