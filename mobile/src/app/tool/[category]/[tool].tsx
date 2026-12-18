import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FilegoWebView } from '@/components/filego-webview';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { findTool } from '@/lib/catalog';

/** One tool: the website's /app/tools page, which shows the tool without site menus or ads. */
export default function ToolScreen() {
  const params = useLocalSearchParams<{ category: string; tool: string }>();
  const tool = findTool(params.category, params.tool);
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  if (!tool) {
    return <ThemedText style={styles.missing}>This tool isn&apos;t available.</ThemedText>;
  }

  const path = `/app/tools/${tool.category.slug}/${tool.slug}`;

  return (
    <View style={[styles.flex, { backgroundColor: theme.background, paddingBottom: insets.bottom }]}>
      <Stack.Screen options={{ title: tool.name }} />
      <FilegoWebView path={path} homePath={path} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  missing: { padding: 32, textAlign: 'center' },
});
