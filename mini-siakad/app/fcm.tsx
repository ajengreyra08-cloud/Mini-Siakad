import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

export async function registerForPushToken() {
  if (!Device.isDevice) return null;

  const { status } =
    await Notifications.getPermissionsAsync();
  if (status !== "granted") {
    await Notifications.requestPermissionsAsync();
  }

  const token =
    (await Notifications.getExpoPushTokenAsync())
      .data;

  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync(
      "default",
      {
        name: "default",
        importance:
          Notifications.AndroidImportance.MAX,
      }
    );
  }

  return token;
}
