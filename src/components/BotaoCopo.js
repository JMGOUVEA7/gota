import { Pressable, StyleSheet, Text } from 'react-native';
import { cores } from '../tema';

export default function BotaoCopo({ml}) {
  return (
    <Pressable
      style={estilos.botao}
      onPress={() => console.log(`Copo de ${ml} ml`)}
    >
      <Text style={estilos.texto}>+{ml} ml</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: {
    backgroundColor: cores.agua,
    borderRadius: 12,
    padding: 12,
  },
  texto: {
    color: cores.textoNoAzul,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
