import { useEffect, useState } from 'react';
import { Camera } from 'react-native-vision-camera';

export default function usePermissions() {
  const [status, setStatus] = useState('unavailable');

  useEffect(() => {
    (async () => {
      const cameraPermission = await Camera.getCameraPermissionStatus();
      if (cameraPermission !== 'authorized') {
        const newPermission = await Camera.requestCameraPermission();
        setStatus(newPermission);
      } else {
        setStatus(cameraPermission);
      }
    })();
  }, []);

  return status;
}
