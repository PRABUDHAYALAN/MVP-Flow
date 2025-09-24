import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
  Clipboard,
  Alert,
} from "react-native";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const stories = [
  { name: "Add Story", avatar: require("../assets/add-story1.jpg") },
  { name: "Deepak", avatar: require("../assets/deepak1.jpg") },
  { name: "Gurud", avatar: require("../assets/gurud.jpg") },
  { name: "Swetha", avatar: require("../assets/swetha.jpg") },
  { name: "Anu", avatar: require("../assets/anu.jpg") },
];

const promptText =
  "A photorealistic man, distinct from previous iterations, with a thoughtful expression and gentle demeanor. He is dressed in a dark, simple, modern outfit (like a fitted dark grey t-shirt and trousers). He stands within an intricate neural network visualized as a glowing, organic, techno-magical forest of interconnected fibers and crystalline structures. Data streams flow like rivers of light through a bioluminescent landscape. In his hand, he delicately holds a long, luminous, ethereal flower that glows with soft light. The man is small relative to the grand scale of the forest, looking slightly down at the flower. The environment maintains a blend of ethereal sci-fi and digital art: deep purples, blues, and electric greens. Volumetric lighting, extreme detail, trending on ZBrushCentral and Behance, 8K photorealistic man, sharp focus on the man and the flower.";

export default function HomeScreen() {
  const [showPrompt, setShowPrompt] = useState(false);

  const copyPromptToClipboard = () => {
    Clipboard.setString(promptText);
    Alert.alert("Copied", "Prompt text copied to clipboard");
    setShowPrompt(false);
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("../assets/hoood.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.headerIcons}>
          <Image source={require("../assets/heart.png")} style={styles.icon} />
          <Image source={require("../assets/chat.png")} style={styles.icon} />
          <Image source={require("../assets/bell.png")} style={styles.icon} />
        </View>
      </View>

      {/* STORIES */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.storiesRow}
      >
        {stories.map((story, i) => (
          <View key={i} style={styles.storyBubble}>
            <Image source={story.avatar} style={styles.avatar} />
            <Text style={styles.storyName}>{story.name}</Text>
          </View>
        ))}
      </ScrollView>

      {/* POST CARD */}
      <View style={styles.postCard}>
        <View style={styles.postHeader}>
          <Image
            source={require("../assets/deepak1.jpg")}
            style={styles.avatarSmall}
          />
          <View style={styles.profileTextArea}>
            <View style={styles.profileRow}>
              <Text style={styles.username}>Deepak</Text>
              <TouchableOpacity style={styles.trendingButton}>
                <Image
  source={require("../assets/tr.png")}
  style={styles.trendingIcon}
/>

                <Text style={styles.trendingButtonText}>Trending Rank 2</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.time}>3 Minutes Ago</Text>
          </View>
          <TouchableOpacity style={styles.verticalMenuButton}>
            <Feather name="more-vertical" size={29} color="#999" />
          </TouchableOpacity>
        </View>

        <Text style={styles.postText}>
          Hey guys! I really love the city pop hit plastic love and I'm working
          on a cover.{" "}
          <Text style={{ color: "#249e53ff" }}>See More</Text>
        </Text>

        {/* Banner with only top image */}
        <View style={styles.bannerBorderContainer}>
          <View style={styles.topImageContainer}>
            <Image
              source={require("../assets/media2.png")}
              style={styles.topImage}
            />

            {/* Conditionally render prompt eye icon and text toggle */}
            {!showPrompt ? (
              <TouchableOpacity
                style={styles.promptEyeBtn}
                onPress={() => setShowPrompt(true)}
              >
                <Ionicons
                  name="eye-outline"
                  size={18}
                  color="#fff"
                  style={{ marginRight: 5 }}
                />
                <Text style={styles.viewPromptBtn}>view prompt</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.promptEyeOnlyBtn}
                onPress={() => setShowPrompt(false)}
              >
                <Ionicons name="eye-outline" size={22} color="#fff" />
              </TouchableOpacity>
            )}

           

            {/* Prompt overlay */}
            {showPrompt && (
              <View style={styles.promptOverlayInline}>
                 <Text style={styles.promptTitle}>PROMPT</Text>
                <TouchableOpacity
                  style={styles.promptCopyBtn}
                  onPress={copyPromptToClipboard}
                >
                  <Feather name="copy" size={22} color="#fff" />
                </TouchableOpacity>
                <ScrollView>
                  <Text style={styles.promptBody}>{promptText}</Text>
                </ScrollView>
              </View>
            )}
          </View>
        </View>

        {/* Likes and comments row */}
        <View style={styles.likesCommentsRow}>
          <Text style={styles.likes}>❤️ 2.8K</Text>
          <Text style={styles.comments}>983 Comments</Text>
        </View>

        {/* Action icons row */}
        <View style={styles.actionRow}>
          <View style={styles.actionLeft}>
            <Image
              source={require("../assets/heart1.png")}
              style={styles.actionIcon}
            />
            <Image
              source={require("../assets/chat1.png")}
              style={styles.actionIcon}
            />
            <Image source={require("../assets/send2.png")} style={styles.actionIcon} />
            <Image source={require("../assets/send.png")} style={styles.actionIcon} />
            <Image source={require("../assets/share1.jpg")} style={styles.actionIcon} />
          </View>
          <Image source={require("../assets/bookmark.png")} style={styles.actionIcon} />
        </View>
      </View>

      {/* Another Post */}
      <View style={styles.postCard}>
        <View style={styles.postHeader}>
          <Image
            source={require("../assets/swetha.jpg")}
            style={styles.avatarSmall}
          />
          <View style={styles.profileTextArea}>
            <Text style={styles.username}>Swetha</Text>
            <Text style={styles.time}>10 Minutes Ago</Text>
          </View>
          <TouchableOpacity style={styles.verticalMenuButton}>
            <Feather name="more-vertical" size={24} color="#999" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
    marginTop: 8,
  },
  logo: { width: 180, height: 180 },
  headerIcons: { flexDirection: "row" },
  icon: { width: 30, height: 30, marginHorizontal: 7 },

  storiesRow: {
    paddingVertical: 10,
    paddingLeft: -10,
    marginHorizontal: 27,
    marginTop: -60,
  },
  storyBubble: { alignItems: "center", marginRight: 10, position: "relative" },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#5c5658ff",
  },
  storyName: { marginTop: 4, fontSize: 12, color: "#444", fontWeight:700,   fontFamily: "Inter"},


  trendingIcon: {
  width: 16,
  height: 16,
  resizeMode: "contain",
  marginRight: 6,
},


  postCard: {
    marginVertical: 3,
    marginHorizontal: 20,
    backgroundColor: "white",
    padding: 12,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    position: "relative",
  },
  avatarSmall: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 10,
  },
  profileTextArea: {
    flex: 1,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  username: {
    fontWeight: "800",
    fontSize: 21,
    color: "#222",
    marginTop:-6,
     fontFamily: "Inter",
  },
  time: {
    fontSize: 11,
    color: "#999",
    marginTop:5,
  },
trendingButtonText: {
  fontSize:12,
},

  trendingButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginLeft: 45,
    marginBottom:-16,
  },
  trendingIcon: { width: 20, height: 20, marginRight: 4 },

  verticalMenuButton: {
    position: "absolute",
    top: 7,
    right: -10,
    padding: 4,
  },

  postText: {
    fontSize: 15,
    color: "#333",
    marginBottom: 12,
    fontWeight: "700",
    fontFamily: "Poppins",
    
  },

  
  topImageContainer: {
    position: "relative",
  },
  topImage: {
    width: "119%",
    height: 290,
    borderRadius: 0,
    marginLeft: -32,
    marginTop: 7,
  },

  promptEyeBtn: {
    position: "absolute",
    top: 12,
    right: -15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(24,24,24,0.77)",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
    zIndex: 5,
  },
  promptEyeOnlyBtn: {
    position: "absolute",
    top: 12,
    right: 14,
    backgroundColor: "rgba(24,24,24,0.77)",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    zIndex: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  viewPromptBtn: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  promptTag: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#e9c3d6",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
    zIndex: 4,
  },
  promptTagText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9e4147",
  },

  likesCommentsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
    marginHorizontal: 5,
  },
  likes: {
    fontSize: 13,
    fontWeight: "500",
    color: "#222",
  },
  comments: {
    fontSize: 12,
    color: "#666",
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionIcon: {
    width: 35,
    height: 35,
    marginRight: 15,
    marginTop:5,
  },

  promptOverlayInline: {
    position: "absolute",
    top: 45,
    left: 12,
    right: 12,
    bottom: 34,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 18,
    padding: 22,
    paddingTop: 28,
    zIndex: 10,
  },
  promptTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: -5,
    letterSpacing: 0.60,
    textAlign: "center",
    marginTop:-10,
    marginRight:187,
  },
  promptBodyWrapper: {
    flex: 1,
  },
  promptBody: {
    color: "#fff",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "justify",
    marginTop:20,
  },
  promptCopyBtn: {
    position: "absolute",
    top: 15,
    right: 18,
    zIndex: 11,
  },
});
