import { View, Text, StyleSheet, Alert } from 'react-native';
import React, { useEffect } from 'react';
import { getApp } from '@react-native-firebase/app';
import {
  getMessaging,
  onMessage,
  onNotificationOpenedApp,
  getInitialNotification,
} from '@react-native-firebase/messaging';
import { useNotifications } from './src/notifications/useNotifications';

const App = () => {
  useNotifications();

  const app = getApp();
  const messaging = getMessaging(app);

  // FOREGROUND
  useEffect(() => {
    const unsubscribe = onMessage(messaging, async remoteMessage => {
      console.log('Foreground:', remoteMessage);
      Alert.alert('Push Notification', remoteMessage.notification?.title);
    });

    return unsubscribe;
  }, []);

  // BACKGROUND → OPEN
  useEffect(() => {
    const unsubscribe = onNotificationOpenedApp(messaging, remoteMessage => {
      console.log('Opened from background:', remoteMessage);
    });

    return unsubscribe;
  }, []);

  // KILL STATE
  useEffect(() => {
    getInitialNotification(messaging).then(remoteMessage => {
      if (remoteMessage) {
        console.log('Opened from kill state:', remoteMessage);
      }
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text>Push Notifications</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
