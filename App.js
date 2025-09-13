import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Alert,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Pressable,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

// Reusable Custom Button
function CustomButton({ title, onPress }) {
  return (
    <Pressable style={styles.customButton} onPress={onPress}>
      <Text style={styles.customButtonText}>{title}</Text>
    </Pressable>
  );
}

// 1. Login Screen
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.flexContainer}>
      {/* Header */}
      <View style={styles.headerBar}>
        <Text style={styles.headerText}>Login</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />

        <CustomButton
          title="Login"
          onPress={() =>
            Alert.alert("Login Info", `Email: ${email}\nPassword: ${password}`)
          }
        />

        {/* Navigation Buttons */}
        <CustomButton
          title="Go to Posts"
          onPress={() => navigation.navigate("Posts")}
        />
        <CustomButton
          title="Go to Counter"
          onPress={() => navigation.navigate("Counter")}
        />
      </View>

      {/* Footer */}
      <View style={styles.footerBar}>
        <Text style={styles.footerText}>End of App</Text>
      </View>
    </SafeAreaView>
  );
}

// 2. Post List Screen
function PostListScreen({ navigation }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <SafeAreaView style={styles.flexContainer}>
      {/* Header */}
      <View style={styles.headerBar}>
        <Text style={styles.headerText}>Posts</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate("Details", { post: item })}
              style={styles.postCard}
            >
              <Text style={styles.postTitle}>{item.title}</Text>
              <Text numberOfLines={2}>{item.body}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Footer */}
      <View style={styles.footerBar}>
        <Text style={styles.footerText}>End of List</Text>
      </View>
    </SafeAreaView>
  );
}

// 3. Details Screen
function DetailsScreen({ route }) {
  const { post } = route.params;
  return (
    <SafeAreaView style={styles.flexContainer}>
      {/* Header */}
      <View style={styles.headerBar}>
        <Text style={styles.headerText}>Post Details</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.postTitle}>{post.title}</Text>
        <Text style={{ marginTop: 10 }}>{post.body}</Text>
      </View>

      {/* Footer */}
      <View style={styles.footerBar}>
        <Text style={styles.footerText}>End of Post</Text>
      </View>
    </SafeAreaView>
  );
}

// 4. Counter Screen
function CounterScreen() {
  const [count, setCount] = useState(0);
  return (
    <SafeAreaView style={styles.flexContainer}>
      {/* Header */}
      <View style={styles.headerBar}>
        <Text style={styles.headerText}>Counter</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.counterText}>{count}</Text>
        <View style={styles.buttonRow}>
          <CustomButton title="+" onPress={() => setCount(count + 1)} />
          <CustomButton title="-" onPress={() => setCount(count - 1)} />
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footerBar}>
        <Text style={styles.footerText}>End of Counter</Text>
      </View>
    </SafeAreaView>
  );
}

// Navigation Setup
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Posts" component={PostListScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="Counter" component={CounterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? 25 : 0, // status bar space on Android
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },

  // Custom Button
  customButton: {
    backgroundColor: "#b8967e",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  customButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  // Header/Footer
  headerBar: {
    paddingVertical: 20,
    backgroundColor: "#b8967e",
    alignItems: "center",
  },
  headerText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
  },
  footerBar: {
    paddingVertical: 20,
    backgroundColor: "#eee",
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#555",
  },

  // Posts
  postCard: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  postTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },

  // Counter
  counterText: {
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
});
