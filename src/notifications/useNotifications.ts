import { PermissionsAndroid, Platform } from 'react-native';
PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
import messaging from '@react-native-firebase/messaging';
import { useEffect } from 'react';

async function requestPermission() {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
  }
}
async function getToken() {
  try {
    const token = await messaging().getToken();
    console.log('FCM Token:', token);
  } catch (error) {
    console.log('Failed to get FCM Token');
  }
}
export const useNotifications = () => {
  useEffect(() => {
    requestPermission();
    getToken();
  }, []);
};
