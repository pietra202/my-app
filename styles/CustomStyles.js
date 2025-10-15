import { StyleSheet } from "react-native";
import { useTheme } from "react-native-buildstrap";

export function customStyles() {
  const { theme } = useTheme(); // Obter o tema atual
  const body = {
    text: { fontSize: 20, fontWeight: "bold", color: theme.text }, // Cor do texto baseada no tema
  };
  return StyleSheet.create({ body });
}