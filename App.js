// Gota: meta de água. Este arquivo é a tela do app: o que aparece no celular.
// Etapa 1 (E29): a sua saudação e a meta do dia.
// Etapa 2 (E30): estilos, a gota no topo e o seu BotaoCopo.
// Etapa 3 (E31): os registros, o total, a lista e o Remover.

import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import Tela from './src/components/Tela';
import BotaoCopo from './src/components/BotaoCopo';
import Linha from './src/components/Linha';
import ItemRegistro from './src/components/ItemRegistro';
import ProgressoMeta from './src/components/ProgressoMeta';
import ListaVazia from './src/components/ListaVazia';
import { cores } from './src/tema';
import { useState } from 'react';
import { horaAgora } from './src/hora';

export default function App() {
  const [registros, setRegistros] = useState([]);

  function adicionarCopo(ml) {
    const novo = { id: Date.now(), ml: ml, hora: horaAgora() };
    setRegistros([novo, ...registros]);
  }
  const total = registros.reduce((soma, registro) => soma + registro.ml, 0);

  function removerRegistro(id) {
    const listaNova = registros.filter(registro => registro.id !== id);
    setRegistros(listaNova);
  }

  return (
    <Tela>
      <View>
        <Image source={require('./assets/gota.png')} style={estilos.gota} />
        <Text style={estilos.titulo}>Gota</Text>
        <Text style={estilos.saudacao}>Olá, Ana! Bora beber água hoje?</Text>
      </View>

      <ProgressoMeta total={total} meta={2000} />

      <Linha>
        <BotaoCopo ml={200} aoAdicionar={adicionarCopo} />
        <BotaoCopo ml={300} aoAdicionar={adicionarCopo} />
        <BotaoCopo ml={500} aoAdicionar={adicionarCopo} />
      </Linha>

      <Text style={estilos.secao}>Registros de hoje</Text>
      <FlatList
        data={registros}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ItemRegistro ml={item.ml} hora={item.hora} aoRemover={() => removerRegistro(item.id)} />
        )}
        ListEmptyComponent={<ListaVazia texto="Nenhum copo registrado hoje" />}
      />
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

  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.texto,
  },

});
