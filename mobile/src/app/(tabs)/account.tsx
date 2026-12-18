import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FilegoWebView, type FilegoWebViewHandle } from '@/components/filego-webview';
import { BottomTabInset } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Sign-in, plan and credits come from the website's /app/account page. */
export default function AccountScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const webview = useRef<FilegoWebViewHandle>(null);
  const firstFocus = useRef(true);

  // Refresh when the tab is opened again, e.g. after signing in from a tool.
  useFocusEffect(
    useCallback(() => {
      if (firstFocus.current) {
        firstFocus.current = false;
        return;
      }
      webview.current?.reload();
    }, [])
  );

  return (
    <View
      style={[
        styles.flex,
        { backgroundColor: theme.background, paddingTop: insets.top, paddingBottom: insets.bottom + BottomTabInset },
      ]}>
      <FilegoWebView ref={webview} path="/app/account" homePath="/app/account" />
    </View>
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });
