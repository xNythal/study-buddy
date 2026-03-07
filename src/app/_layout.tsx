import ChatWrapper from '@/components/ChatWrapper'
import { AppProvider } from '@/contexts/AppProvider'
import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import * as Sentry from '@sentry/react-native'
import { Stack } from 'expo-router'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import '../../global.css'

Sentry.init({
  dsn: 'https://ace86d9a52c231942029988149eac319@o4510976381878272.ingest.de.sentry.io/4510982271533136',

  sendDefaultPii: true,

  enableLogs: true,

  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [
    Sentry.mobileReplayIntegration(),
    Sentry.feedbackIntegration(),
  ],

  // spotlight: __DEV__,
})
function RootLayout() {
  return (
    <GestureHandlerRootView className='flex-1'>
      <ClerkProvider tokenCache={tokenCache}>
        <AppProvider>
          <ChatWrapper>
            <SafeAreaView className='flex-1 bg-background'>
              <Stack screenOptions={{ headerShown: false }} />
            </SafeAreaView>
          </ChatWrapper>
        </AppProvider>
      </ClerkProvider>
    </GestureHandlerRootView>
  )
}

export default Sentry.wrap(RootLayout)
