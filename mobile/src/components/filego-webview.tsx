import { router, useFocusEffect } from 'expo-router';
import { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Linking, Pressable, StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent, type WebViewNavigation } from 'react-native-webview';
import type { ShouldStartLoadRequest } from 'react-native-webview/lib/WebViewTypes';

import { ThemedText } from '@/components/themed-text';
import { APP_UA_TOKEN, SITE_HOSTS, SITE_URL } from '@/constants/config';
import { useTheme } from '@/hooks/use-theme';
import { type BridgeMessage, createDownloadReceiver, DOWNLOAD_BRIDGE_JS } from '@/lib/download-bridge';
import { findTool } from '@/lib/catalog';

export type FilegoWebViewHandle = { reload: () => void };

type Props = {
  /** Path on the website, such as /app/tools/pdf-tools/pdf-merge. */
  path: string;
  /** Path to show instead when the site sends the user to its dashboard or home page. */
  homePath?: string;
};

/** Website pages the app never shows: prices and checkout (store rules), and admin. */
const BLOCKED_PATHS = [/^\/pricing/, /^\/admin/, /^\/api\/(payments|razorpay)/];

function parse(url: string) {
  try {
    return new URL(url);
  } catch {
    return null;
  }
}

/**
 * The website inside the app. Keeps the user on FileGo pages built for the app,
 * opens other sites in the browser, and turns web downloads into native files.
 */
export const FilegoWebView = forwardRef<FilegoWebViewHandle, Props>(function FilegoWebView(
  { path, homePath },
  ref
) {
  const theme = useTheme();
  // The library's default generic (P = undefined) makes its props `never`; pass P explicitly.
  const webview = useRef<WebView<object>>(null);
  const canGoBack = useRef(false);
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const receive = useMemo(() => createDownloadReceiver({ onProgress: setSaving }), []);
  const source = useMemo(() => ({ uri: `${SITE_URL}${path}` }), [path]);

  useImperativeHandle(ref, () => ({ reload: () => webview.current?.reload() }), []);

  // Android back button goes back inside the page first.
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (!canGoBack.current) return false;
        webview.current?.goBack();
        return true;
      });
      return () => sub.remove();
    }, [])
  );

  const loadInPlace = useCallback((target: string) => {
    const script = `window.location.replace(${JSON.stringify(`${SITE_URL}${target}`)}); true;`;
    webview.current?.injectJavaScript(script);
  }, []);

  const onShouldStartLoadWithRequest = useCallback(
    (request: ShouldStartLoadRequest) => {
      // Only steer the page itself; iframes (embeds, analytics) load as usual.
      if (request.isTopFrame === false) return true;
      const url = parse(request.url);
      if (!url) return true;
      if (url.protocol === 'blob:' || url.protocol === 'data:' || url.protocol === 'about:') return true;

      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        void Linking.openURL(request.url).catch(() => {});
        return false;
      }

      // Other sites open in the browser, except GitHub sign-in, which must share the WebView's cookies.
      if (!SITE_HOSTS.has(url.host)) {
        if (url.host === 'github.com') return true;
        void Linking.openURL(request.url);
        return false;
      }

      const pathname = url.pathname;
      if (BLOCKED_PATHS.some((re) => re.test(pathname))) return false;

      // A website tool page opens as a native tool screen.
      const toolMatch = pathname.match(/^\/tools\/([^/]+)\/([^/]+)\/?$/);
      if (toolMatch) {
        const tool = findTool(toolMatch[1], toolMatch[2]);
        if (tool) {
          if (path === `/app/tools/${tool.category.slug}/${tool.slug}`) {
            loadInPlace(path);
          } else {
            router.push({ pathname: '/tool/[category]/[tool]', params: { category: tool.category.slug, tool: tool.slug } });
          }
          return false;
        }
      }

      // After sign-in the site lands on /dashboard or /; send the user back to this screen.
      if (homePath && (pathname === '/' || /^\/dashboard\/?$/.test(pathname))) {
        loadInPlace(homePath);
        return false;
      }

      // Dashboard pages (settings, account deletion) open on the website in the browser;
      // they carry upgrade links the app must not show.
      if (pathname.startsWith('/dashboard/')) {
        void Linking.openURL(request.url);
        return false;
      }

      return true;
    },
    [homePath, loadInPlace, path]
  );

  const onMessage = useCallback(
    (event: WebViewMessageEvent) => {
      let message: BridgeMessage;
      try {
        message = JSON.parse(event.nativeEvent.data);
      } catch {
        return;
      }
      receive(message);
    },
    [receive]
  );

  const onNavigationStateChange = useCallback((state: WebViewNavigation) => {
    canGoBack.current = state.canGoBack;
  }, []);

  if (failed) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ThemedText type="smallBold">You&apos;re offline</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
          FileGo tools need an internet connection to load. Your files stay on your phone.
        </ThemedText>
        <Pressable
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={() => {
            setFailed(false);
            webview.current?.reload();
          }}>
          <ThemedText type="smallBold" style={styles.buttonText}>
            Try again
          </ThemedText>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <WebView<object>
        ref={webview}
        source={source}
        style={[styles.flex, { backgroundColor: theme.background }]}
        applicationNameForUserAgent={APP_UA_TOKEN}
        injectedJavaScriptBeforeContentLoaded={DOWNLOAD_BRIDGE_JS}
        onMessage={onMessage}
        onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
        onNavigationStateChange={onNavigationStateChange}
        onError={() => setFailed(true)}
        startInLoadingState
        renderLoading={() => (
          <View style={[styles.loading, { backgroundColor: theme.background }]}>
            <ActivityIndicator color={theme.primary} />
          </View>
        )}
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        domStorageEnabled
        javaScriptEnabled
        allowFileAccess={false}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        setSupportMultipleWindows={false}
        pullToRefreshEnabled
        forceDarkOn={false}
        // Tools use WASM and large buffers; keep Chrome's memory budget.
        androidLayerType="hardware"
      />
      {saving && (
        <View style={[styles.saving, { backgroundColor: theme.backgroundElement }]}>
          <ActivityIndicator color={theme.primary} size="small" />
          <ThemedText type="small">Preparing your file…</ThemedText>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  loading: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 },
  centerText: { textAlign: 'center' },
  button: { marginTop: 8, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 999 },
  buttonText: { color: '#fff' },
  saving: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
