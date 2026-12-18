import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ToolRow } from '@/components/tool-row';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { findCategory } from '@/lib/catalog';

export default function CategoryScreen() {
  const { category: slug } = useLocalSearchParams<{ category: string }>();
  const category = findCategory(slug);
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  if (!category) {
    return <ThemedText style={styles.missing}>This category isn&apos;t available.</ThemedText>;
  }

  const tools = category.tools.map((tool) => ({ ...tool, category }));

  return (
    <>
      <Stack.Screen options={{ title: category.title }} />
      <FlatList
        style={{ backgroundColor: theme.background }}
        data={tools}
        keyExtractor={(tool) => tool.slug}
        renderItem={({ item }) => <ToolRow tool={item} />}
        ListHeaderComponent={
          <ThemedText type="small" themeColor="textSecondary">
            {category.description}
          </ThemedText>
        }
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + Spacing.three }]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: { padding: Spacing.three, gap: Spacing.two },
  missing: { padding: Spacing.four, textAlign: 'center' },
});
