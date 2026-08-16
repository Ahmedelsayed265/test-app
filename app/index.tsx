import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Image,
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View>
      <StatusBar
        backgroundColor="green"
        translucent={true}
        barStyle="dark-content"
      />

      <ScrollView
        contentContainerStyle={{
          padding: 12,
          backgroundColor: "#f4f4f4",
          gap: 12,
        }}
      >
        <Image
          source={{ uri: "https://picsum.photos/200/300" }}
          style={{ width: "100%", height: 400 }}
        />

        <ImageBackground
          source={require("@/assets/images/icon.png")}
          style={{ width: "100%", height: 400 }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
            }}
          >
            <Pressable
              // onLongPress={() => alert("Hello World Long Press")}
              // onPressIn={() => alert("Hello World Press In")}
              // onPressOut={() => alert("Hello World Press Out")}
              onPress={() => Alert.alert("delete account", "Are you sure you want to delete your account?", [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", onPress: () => Alert.alert(" Account Deleted") },
              ])}
              style={{ backgroundColor: "white", padding: 12, borderRadius: 8 }}
            >
              <Text style={{ color: "#000", fontSize: 16, fontWeight: "bold" }}>
                Delete Account
              </Text>
            </Pressable>
          </View>
        </ImageBackground>

        <Image
          source={{ uri: "https://picsum.photos/200/300" }}
          style={{ width: "100%", height: 400 }}
        />

        <ImageBackground
          source={require("@/assets/images/icon.png")}
          style={{ width: "100%", height: 400 }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
            }}
          >
            <Button
              title="Hello World"
              color="#000"
              onPress={() => setModalVisible(true)}
            />
          </View>
        </ImageBackground>

        <Modal
          visible={modalVisible}
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View
            style={styles.container}
          >
            <Text>Hello World</Text>
            <Button
              title="Close"
              color="#000"
              onPress={() => setModalVisible(false)}
            />
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
});