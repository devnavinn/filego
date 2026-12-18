import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ToolRow } from '@/components/tool-row';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { categories, categoryIcons, popularTools } from '@/lib/catalog';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + Spacing.three, paddingBottom: insets.bottom + BottomTabInset + Spacing.three },
      ]}>
      <View style={styles.header}>
        <ThemedText type="subtitle">FileGo</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          PDF, image, video and AI tools. Most run right on your phone.
        </ThemedText>
      </View>

      <ThemedText type="smallBold" style={styles.section}>
        Categories
      </ThemedText>
      <View style={styles.grid}>
        {categories.map((category) => (
          <Pressable
            key={category.slug}
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/category/[category]', params: { category: category.slug } })}
            style={({ pressed }) => [
              styles.card,
              { backgroundColor: pressed ? theme.backgroundSelected : theme.backgroundElement },
            ]}>
            <SymbolView name={categoryIcons[category.id] ?? categoryIcons.ai} tintColor={theme.primary} size={24} />
            <ThemedText type="smallBold" numberOfLines={2}>
              {category.title}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {category.tools.length} tools
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <ThemedText type="smallBold" style={styles.section}>
        Popular
      </ThemedText>
      <View style={styles.list}>
        {popularTools.map((tool) => (
          <ToolRow key={tool.slug} tool={tool} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.three, gap: Spacing.three },
  header: { gap: Spacing.one },
  section: { marginTop: Spacing.two },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  card: { width: '48%', flexGrow: 1, padding: Spacing.three, borderRadius: 16, gap: Spacing.one },
  list: { gap: Spacing.two },
});
