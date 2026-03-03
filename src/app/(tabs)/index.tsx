import { useAuth } from '@clerk/clerk-expo'
import * as Sentry from '@sentry/react-native'
import { Button, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Index() {
  const { signOut } = useAuth()

  return (
    <SafeAreaView className='flex-1 bg-background'>
      <TouchableOpacity onPress={() => signOut()}>
        <Text>Sign out</Text>
      </TouchableOpacity>
      <Button
        title='Try!'
        onPress={() => {
          Sentry.captureException(new Error('First error'))
        }}
      />
    </SafeAreaView>
  )
}
