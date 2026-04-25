import { Audio } from 'expo-av';

export const sounds = {
  async playCorrect() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'data:audio/wav;base64,UklGRl9vT19tele' },
        { shouldPlay: true }
      );
      setTimeout(() => sound.unloadAsync(), 1000);
    } catch (error) {
      console.log('Sound not available');
    }
  },
  async playIncorrect() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'data:audio/wav;base64,UklGRl9vT19tele' },
        { shouldPlay: true }
      );
      setTimeout(() => sound.unloadAsync(), 1000);
    } catch (error) {
      console.log('Sound not available');
    }
  },
  async playClick() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'data:audio/wav;base64,UklGRl9vT19tele' },
        { shouldPlay: true }
      );
      setTimeout(() => sound.unloadAsync(), 500);
    } catch (error) {
      console.log('Sound not available');
    }
  },
  async playSuccess() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'data:audio/wav;base64,UklGRl9vT19tele' },
        { shouldPlay: true }
      );
      setTimeout(() => sound.unloadAsync(), 2000);
    } catch (error) {
      console.log('Sound not available');
    }
  },
};

export default sounds;