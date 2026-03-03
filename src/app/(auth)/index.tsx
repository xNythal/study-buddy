import authImage from '@/assets/images/auth.png'
import googleLogo from '@/assets/images/google.png'
import { useAuth, useSSO } from '@clerk/clerk-expo'
import { FontAwesome6, Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { Redirect, useRouter } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, Pressable, Text, View } from 'react-native'

type Strategy = 'oauth_google' | 'oauth_discord' | 'oauth_github'

const featureChips = [
  {
    icon: 'videocam' as const,
    label: 'Video Calls',
    color: '#A29BFE',
    bg: 'bg-primary/12 border-primary/20',
  },
  {
    icon: 'chatbubbles' as const,
    label: 'Study Rooms',
    color: '#FF6B6B',
    bg: 'bg-accent/12 border-accent/20',
  },
  {
    icon: 'people' as const,
    label: 'Find Partners',
    color: '#00B894',
    bg: 'bg-accent-secondary/12 border-accent-secondary/20',
  },
]

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth()
  const [loadingStrategy, setLoadingStrategy] = useState<Strategy | null>(null)
  const { startSSOFlow } = useSSO()
  const isLoading = !!loadingStrategy

  const router = useRouter()

  async function handleAuth(strategy: Strategy) {
    if (loadingStrategy) return
    setLoadingStrategy(strategy)
    let provider = strategy.replace('oauth_', '')
    provider = provider.charAt(0).toUpperCase() + provider.slice(1)
    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy })
      if (!setActive || !createdSessionId) {
        return Alert.alert(
          'Sign-in Incomplete',
          `${provider} sign-in did not complete. Please try again.`,
        )
      }
      await setActive({ session: createdSessionId })
      router.replace('/(tabs)')
    } catch (error) {
      console.log('Error while authenticating using', strategy, ':', error)
      Alert.alert(
        'Sign-in Error',
        `Failed to sign in with ${provider}. Please try again.`,
      )
    } finally {
      setLoadingStrategy(null)
    }
  }

  if (!isLoaded) return

  if (isSignedIn) {
    return <Redirect href='/(tabs)' />
  }

  return (
    <View className='flex-1 bg-background'>
      <View className='absolute inset-0'>
        <LinearGradient
          colors={['#0F0E17', '#1A1A2E', '#2D1B69', '#1A1A2E', '#0F0E17']}
          locations={[0, 0.25, 0.5, 0.75, 1]}
          style={{ width: '100%', height: '100%' }}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>
      <View className='flex-1 justify-between'>
        <View>
          <View className='items-center pt-10 pb-2'>
            <View className='w-16 h-16 rounded-[20px] bg-primary/15 items-center justify-center border border-primary/20'>
              <Ionicons name='school' size={30} color='#A29BFE' />
            </View>

            <Text className='text-3xl font-extrabold text-foreground tracking-tight mt-4 font-mono'>
              StudyBuddy
            </Text>

            <Text className='text-foreground-muted text-[15px] mt-1.5 tracking-wide'>
              Learn together, grow together
            </Text>
          </View>
          <View className='items-center px-6 mt-4'>
            <Image
              source={authImage}
              style={{ width: 320, height: 350 }}
              contentFit='cover'
            />
          </View>
          <View className='flex-row flex-wrap justify-center gap-3 px-6 mt-5'>
            {featureChips.map((chip) => (
              <View
                key={chip.label}
                className={`flex-row items-center gap-1.5 px-3.5 py-2 rounded-full border ${chip.bg}`}
              >
                <Ionicons name={chip.icon} size={14} color={chip.color} />
                <Text className='text-foreground-muted text-xs font-semibold tracking-wide'>
                  {chip.label}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View className='px-8 pb-4'>
          <View className='flex-row items-center gap-3 mb-6'>
            <View className='flex-1 h-px bg-border' />
            <Text className='text-foreground-subtle text-xs font-medium tracking-widest uppercase'>
              Continue with
            </Text>
            <View className='flex-1 h-px bg-border' />
          </View>
          <View className='flex-row justify-center items-center gap-4 mb-5'>
            <Pressable
              accessibilityLabel='Continue with Google'
              accessibilityRole='button'
              className='size-20 rounded-2xl bg-white items-center justify-center active:scale-95 active:opacity-50 shadow-lg shadow-white/10'
              disabled={!!loadingStrategy}
              onPress={() => !loadingStrategy && handleAuth('oauth_google')}
            >
              {loadingStrategy === 'oauth_google' ? (
                <ActivityIndicator size={'small'} color={'#6C5CE7'} />
              ) : (
                <Image
                  source={googleLogo}
                  style={{ width: 28, height: 28 }}
                  contentFit='contain'
                />
              )}
            </Pressable>
            <Pressable
              accessibilityLabel='Continue with Discord'
              accessibilityRole='button'
              className='size-20 rounded-2xl bg-surface border border-border-light items-center justify-center active:scale-95 active:opacity-50'
              disabled={!!loadingStrategy}
              onPress={() => !loadingStrategy && handleAuth('oauth_discord')}
            >
              {loadingStrategy === 'oauth_discord' ? (
                <ActivityIndicator size={'small'} color={'#6C5CE7'} />
              ) : (
                <FontAwesome6 name='discord' size={28} color='#5865F2' />
              )}
            </Pressable>
            <Pressable
              accessibilityLabel='Continue with Discord'
              accessibilityRole='button'
              className='size-20 rounded-2xl bg-surface border border-border-light items-center justify-center active:scale-95 active:opacity-50'
              disabled={!!loadingStrategy}
              onPress={() => !loadingStrategy && handleAuth('oauth_github')}
            >
              {loadingStrategy === 'oauth_github' ? (
                <ActivityIndicator size='small' color='#6C5CE7' />
              ) : (
                <Ionicons name='logo-github' size={28} color='#FFFFFE' />
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  )
}
