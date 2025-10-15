import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import { createStyles, useTheme } from "react-native-buildstrap";
import { customStyles } from "../styles/CustomStyles";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const styles = createStyles(customStyles());
  const { toggleTheme, isDark, theme } = useTheme(); // Adicionado `theme`
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.text, styles.mb1]}>Pagina Inicial</Text>
      <TouchableOpacity
        onPress={toggleTheme}
        style={[ {backgroundColor "#ff69b4"} styles.bgPrimary, styles.px2, styles.py1, styles.roundedCircle]}
      >
        <Text style={[styles.textLight]}>Troca Tema</Text>
        {isDark ? (
          <Ionicons name="sunny" size={20} color="white" />
        ) : (
          <Ionicons name="moon" size={20} color="white" />
        )}
      </TouchableOpacity>
      <Text style={[styles.mt2, styles.text]}>Meu estilo próprio</Text>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
    </View>
  );
}