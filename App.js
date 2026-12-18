// Gota: meta de água. Este arquivo é a tela do app: o que aparece no celular.
// Etapa 1 (E29): a sua saudação e a meta do dia.
// Etapa 2 (E30): estilos, a gota no topo e o seu BotaoCopo.
// Etapa 3 (E31): os registros, o total, a lista e o Remover.
import { Image, StyleSheet, Text, View } from 'react-native';
import Tela from './src/components/Tela';
import BotaoCopo from './src/components/BotaoCopo';
import Linha from './src/components/Linha';
import { cores } from './src/tema';
// Etapa 3 (E31): o import do useState, da FlatList, do ProgressoMeta, do ItemRegistro, da ListaVazia e do horaAgora

export default function App() {
  // Etapa 3 (E31): o estado dos registros, as funções adicionarCopo e removerRegistro, e o total

  return (
    <Tela>
      <View>
        <Image source={require('./assets/gota.png')} style={estilos.gota} />
        <Text style={estilos.titulo}>Gota</Text>
        <Text style={estilos.saudacao}>Olá, Ana! Bora beber água hoje?</Text>
      </View>

      <View> 
        <Text>Meta do dia</Text>
        <Text>2000 ml</Text>
      </View>
      
      <Linha>
        <BotaoCopo ml={200} />
        <BotaoCopo ml={300} />
        <BotaoCopo ml={500} />
      </Linha>

      {/* Etapa 3 (E31): o título "Registros de hoje" e a lista */}
    </Tela>
  );
}

const estilos = StyleSheet.create({
  gota: {
    width: 48,
    height: 48,
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: cores.titulo,
  },

  saudacao: {
    fontSize: 16,
    color: cores.textoFraco,
  },
});
