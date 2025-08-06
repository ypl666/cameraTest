import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import usePermissions from '../hooks/usePermissions';
import CameraView from '../components/CameraView';

export default function HomeScreen() {
  const status = usePermissions();

  if (status !== 'authorized') {
    return (
      <View style={styles.center}>
        <Text>请求摄像头权限中: {status}</Text>
      </View>
    );
  }

  return <CameraView />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
