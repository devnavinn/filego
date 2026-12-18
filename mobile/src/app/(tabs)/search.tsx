import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ToolRow } from '@/components/tool-row';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { allTools, searchTools } from '@/lib/catalog';

export default function SearchScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const results = query.trim() ? searchTools(query) : allTools;

  return (
    <View style={[styles.flex, { backgroundColor: theme.background, paddingTop: insets.top + Spacing.two }]}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={`Search ${allTools.length} tools`}
        placeholderTextColor={theme.textSecondary}
        autoCorrect={false}
        clearButtonMode="while-editing"
        returnKeyType="search"
        style={[styles.input, { backgroundColor: theme.backgroundElement, color: theme.text }]}
      />
      <FlatList
        data={results}
        keyExtractor={(tool) => `${tool.category.slug}/${tool.slug}`}
        renderItem={({ item }) => <ToolRow tool={item} />}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + BottomTabInset + Spacing.three }]}
        ListEmptyComponent={
          <ThemedText type="small" themeColor="textSecondary" style={styles.empty}>
            No tools match “{query}”.
          </ThemedText>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  input: { marginHorizontal: Spacing.three, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 14, fontSize: 16 },
  list: { padding: Spacing.three, gap: Spacing.two },
  empty: { textAlign: 'center', marginTop: Spacing.four },
});
