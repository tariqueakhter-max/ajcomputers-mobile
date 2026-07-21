import * as Application from "expo-application";

import { supabase } from "../lib/supabase";

export interface AppUpdate {

  hasUpdate: boolean;

  currentVersion: string;

  latestVersion: string;

  minimumVersion: string;

  apkUrl: string;

  changelog: string;

  forceUpdate: boolean;

}

export async function checkForUpdates(
  appName: "customer" | "admin"
): Promise<AppUpdate> {

  const currentVersion =
    Application.nativeApplicationVersion ??
    "1.0.0";

  const { data, error } = await supabase
    .from("app_versions")
    .select("*")
    .eq("app_name", appName)
    .eq("is_active", true)
    .single();

  if (error) {
    throw error;
  }

  const latestVersion =
    data.latest_version;

  const hasUpdate =
    compareVersions(
      currentVersion,
      latestVersion
    ) < 0;

  return {

    hasUpdate,

    currentVersion,

    latestVersion,

    minimumVersion:
      data.minimum_version,

    apkUrl:
      data.apk_url,

    changelog:
      data.changelog ?? "",

    forceUpdate:
      data.force_update,

  };

}

function compareVersions(
  current: string,
  latest: string
) {

  const a =
    current.split(".").map(Number);

  const b =
    latest.split(".").map(Number);

  const max =
    Math.max(
      a.length,
      b.length
    );

  for (
    let i = 0;
    i < max;
    i++
  ) {

    const x = a[i] ?? 0;

    const y = b[i] ?? 0;

    if (x > y) return 1;

    if (x < y) return -1;

  }

  return 0;

}