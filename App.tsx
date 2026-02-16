import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TouchableOpacity,} from 'react-native';
import { CameraView, CameraType, useCameraPermissions, BarcodeScanningResult, BarcodeType } from 'expo-camera';
import { useEffect, useState } from 'react';
import { BARCODE_TYPES } from './types/BarcodeTypes';


export default function App() {

  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState<boolean>(false);
  const [scanned, setScanned] = useState(false);


  useEffect(() => {
   if (permission && !permission?.granted){
      requestPermission();
   }
    
  }, [permission, requestPermission]);
  
  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
    
  }

  function handleBarcodeScanned(result: BarcodeScanningResult) {
    if (scanned) {
      return;
    }
    setScanned(true);
    setBarcode(result.data);
  }

  return (
    <View style={styles.container}>
      <CameraView 
      style={styles.camera}
      facing={facing}
        barcodeScannerSettings = {{
         // barcodeTypes: ["qr"],
         barcodeTypes: BARCODE_TYPES as BarcodeType[] }}
         onBarcodeScanned={scanned? undefined : handleBarcodeScanned}
      >
        <View pointerEvents='box-none' style={[StyleSheet.absoluteFill, styles.overlay]}>
            {barcode && (
              <View style={styles.resultCard}>
                <Text style={styles.resultText}> Barcode: {barcode} </Text>
                <Button title= "Scan Again" onPress={() => {setScanned(false); setBarcode(null); }} />
              </View>
            )}
          </View>

        <View style={styles.buttonContainer}>
           <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Flip camera</Text>
            </TouchableOpacity>
           </View>
      <StatusBar style="auto" />
        </CameraView>
    </View>
  );
}


/*
<CameraView
  barcodeScannerSettings={{
    barcodeTypes: ["qr"],
  }}
/>

https://docs.expo.dev/versions/latest/sdk/camera/

tärkeä onBarcodeScanned

*/

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    alignItems: 'center',

  }, 
  camera: {
    flex:1,
    width: '100%',
  }, 
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  }, 
  resultCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    margin: 16,
    maxWidth: '90%'
  }, 
  resultText: {
    fontSize: 16,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white'
  },
  overlay: {
    paddingTop: 48,
    alignItems: 'center'
  }

})