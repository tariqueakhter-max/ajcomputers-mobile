import { supabase } from "../../lib/supabase";

export interface PublishUpdateInput {
  appName: "customer" | "admin";
  version: string;
  minimumVersion: string;
  apkUrl: string;
  changelog: string;
  forceUpdate: boolean;
  active: boolean;
}


export async function publishUpdate(
  input: PublishUpdateInput
) {

  const { data, error } =
    await supabase
      .from("app_versions")
      .insert({

        app_name: input.appName,

        latest_version: input.version,

        minimum_version:
          input.minimumVersion,

        apk_url:
          input.apkUrl,

        changelog:
          input.changelog,

        force_update:
          input.forceUpdate,

        is_active: false,

      })
      .select()
      .single();

  if (error) {
    throw error;
  }

  if (input.active) {

    const { error: deactivateError } =
      await supabase
        .from("app_versions")
        .update({
          is_active: false,
        })
        .eq("app_name", input.appName);

    if (deactivateError) {
      throw deactivateError;
    }

    const { error: activateError } =
      await supabase
        .from("app_versions")
        .update({
          is_active: true,
        })
        .eq("id", data.id);

    if (activateError) {
      throw activateError;
    }

  }

}

export interface AppVersion {
  id: string;
  app_name: "customer" | "admin";
  latest_version: string;
  minimum_version: string;
  apk_url: string;
  changelog: string;
  force_update: boolean;
  is_active: boolean;
  created_at: string;
}

export async function getAppVersions(
  appName: "customer" | "admin"
) {

  const { data, error } =
    await supabase
      .from("app_versions")
      .select("*")
      .eq("app_name", appName)
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return data as AppVersion[];

}

export async function activateVersion(
  id: string,
  appName: "customer" | "admin"
) {

  const { error: deactivateError } =
    await supabase
      .from("app_versions")
      .update({
        is_active: false,
      })
      .eq("app_name", appName);

  if (deactivateError) {
    throw deactivateError;
  }

  const { error } =
    await supabase
      .from("app_versions")
      .update({
        is_active: true,
      })
      .eq("id", id);

  if (error) {
    throw error;
  }

}

export async function deleteVersion(
  id: string
) {

  const { error } =
    await supabase
      .from("app_versions")
      .delete()
      .eq("id", id);

  if (error) {
    throw error;
  }

}

