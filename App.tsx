import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Camera, useCameraDevices, CameraPermissionStatus } from 'react-native-vision-camera';

const App = () => {
  const [permissionStatus, setPermissionStatus] = useState<CameraPermissionStatus>('not-determined');
  const [hasPermission, setHasPermission] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const devices = useCameraDevices();
  const device = devices.find(device => device.position === 'back'); // 通过查找后置摄像头设备

  useEffect(() => {
    const checkPermissions = async () => {
      try {
        // 步骤1: 检查当前权限状态
        const status = await Camera.getCameraPermissionStatus();
        
        // 步骤2: 如果未授权则请求权限
        if (status !== 'authorized') {
          const newStatus = await Camera.requestCameraPermission();
          setPermissionStatus(newStatus);
          setHasPermission(newStatus === 'authorized');
        } else {
          setPermissionStatus(status);
          setHasPermission(true);
        }
      } catch (error) {
        console.error('权限请求失败:', error);
        setPermissionStatus('denied');
      } finally {
        setIsLoading(false);
      }
    };

    checkPermissions();
  }, []);

  // 处理加载状态
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>检查权限中...</Text>
      </View>
    );
  }

  // 处理未授权情况
  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          摄像头权限被拒绝: {permissionStatus}
        </Text>
        <Text style={styles.instructionText}>
          请前往设置中手动启用权限
        </Text>
      </View>
    );
  }

  // 处理设备未找到
  if (!device) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>找不到摄像头设备</Text>
        <Text>可用设备: {Object.keys(devices).join(', ') || '无'}</Text>
      </View>
    );
  }

  // 成功渲染摄像头
  return (
    <Camera
      style={StyleSheet.absoluteFill}
      device={device}
      isActive={true}
      video={true}  // 添加必要的props
      audio={true}
    />
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: 'red',
    fontSize: 18,
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default App;