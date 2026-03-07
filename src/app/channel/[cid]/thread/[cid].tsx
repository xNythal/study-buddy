import { EmptyState } from '@/components/EmptyState'
import { FullScreenLoader } from '@/components/FullScreenLoader'
import { useAppContext } from '@/contexts/AppProvider'
import { useHeaderHeight } from '@react-navigation/elements'
import { View } from 'react-native'
import { Channel, Thread } from 'stream-chat-expo'
export default function ThreadScreen() {
  const { channel, thread, setThread } = useAppContext()
  const headerHeight = useHeaderHeight()

  if (channel === null) return <FullScreenLoader message='Loading thread...' />

  return (
    <View className='flex-1 bg-surface'>
      <Channel
        channel={channel}
        keyboardVerticalOffset={headerHeight}
        thread={thread}
        threadList
        EmptyStateIndicator={() => (
          <EmptyState
            icon='book-outline'
            title='No messages yet'
            subtitle='Start a study conversation!'
          />
        )}
      >
        <View className='flex-1 justify-start'>
          <Thread onThreadDismount={() => setThread(null)} />
        </View>
      </Channel>
    </View>
  )
}
