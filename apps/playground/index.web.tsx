import '@expo/metro-runtime';
import 'react-native-gesture-handler';
import { StyleSheet, Text, View } from 'react-native';
import { registerRootComponent } from 'expo';
import { LoadSkiaWeb } from '@shopify/react-native-skia/lib/module/web';
import React from 'react';

function ErrorScreen({ message }: { message: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AmbientKit Demo</Text>
      <Text style={styles.error}>{message}</Text>
      <Text style={styles.hint}>Check the browser console for details.</Text>
    </View>
  );
}

// Metro web production builds do not support dynamic import() code splitting.
// Load Skia WASM first, then require the app in the same bundle.
// See: https://github.com/Shopify/react-native-skia/pull/2017
LoadSkiaWeb({
  locateFile: (file) => `/${file}`,
})
  .then(() => {
    const App = require('./App').default as React.ComponentType;
    registerRootComponent(App);
  })
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'Failed to load demo';
    console.error('AmbientKit demo bootstrap failed:', error);
    registerRootComponent(() => <ErrorScreen message={message} />);
  });

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a0a0f',
    padding: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  error: {
    color: '#ff6b6b',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  hint: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },
});
