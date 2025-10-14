import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import { Image, StyleSheet } from 'react-native';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={ 
        <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1750595132287-5a2368a7fdef?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176'
        }}
        style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Profile
        </ThemedText>
      </ThemedView>

      <ThemedText>Welcome to the profile page</ThemedText>
        <ThemedText type="subtitle">smaller title</ThemedText>
        <ThemedText>
          There was a loud bang.<ThemedText type="defaultSemiBold"> Bang! </ThemedText> Very loud indeed.
        </ThemedText>
      

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 250,
    width: '100%',
    top: 0,
    left: 0,
    position: 'absolute',
    resizeMode: 'cover',
    backgroundColor: 'red',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
