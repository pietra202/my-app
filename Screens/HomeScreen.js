import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import { createStyles, useTheme } from "react-native-buildstrap";
import { customStyles } from "../styles/CustomStyles";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const styles = createStyles(customStyles());
  const { toggleTheme, isDark, theme } = useTheme(); // Adicionado `theme`
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.text, { color: theme.Text }, styles.mb1]}>
        Pagina Inicial
      </Text>
      <TouchableOpacity
        onPress={toggleTheme}
        style={[
          { backgroundColor: "rgba(120, 120, 120, 0.5)" }, // Preto-transparente
          styles.px2,
          styles.py1,
          styles.roundedCircle,
        ]}
      >
        <Text style={{ color: theme.Text }}>Troca Tema</Text>
        {isDark ? (
          <Ionicons name="sunny" size={20} color="white" />
        ) : (
          <Ionicons name="moon" size={20} color="black" />
        )}
      </TouchableOpacity>
      <Text style={[styles.mt2, { color: theme.Text }]}>
        Meu estilo próprio
      </Text>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
    </View>
  );
}
