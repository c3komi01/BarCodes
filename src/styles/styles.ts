import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cameraWrapper: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  camera: {
    width: '100%',
    height: '100%',
  },

  text: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },

  code: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  frame: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: 'red',
    borderRadius: 16,
  },
});
