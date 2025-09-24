import React, { useRef } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { Video } from "expo-av";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function SplashVideo() {
  const router = useRouter();
  const videoRef = useRef(null);

  // Called when video finishes playing
  const handleFinish = (status) => {
    if (status.didJustFinish) {
      router.replace("/HomeScreen");
    }
  };

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={require("../assets/splash.mp4")}
        style={{ width, height }}
        resizeMode="cover"
        shouldPlay
        isLooping={false}
        isMuted
        onPlaybackStatusUpdate={handleFinish}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
});
