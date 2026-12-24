import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ContextMenu from 'react-native-context-menu-view';

const ACTIONS = [{ title: 'First' }, { title: 'Second' }];

function Card({ label, dropdown = false }) {
  return (
    <ContextMenu actions={ACTIONS} dropdownMenuMode={dropdown}>
      {/* Without collapsable={false}, view flattening moves the Text out of the lifted view. */}
      <View collapsable={false} style={styles.card}>
        <Text style={styles.cardText}>{label}</Text>
      </View>
    </ContextMenu>
  );
}

function Row({ title, children }) {
  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.screen}>
      <Row title="1. View (control)">
        <View style={styles.row}>
          <Card label="A" />
        </View>
      </Row>

      <Row title="2. View with overflow: 'hidden'">
        <View style={[styles.row, styles.clip]}>
          <Card label="B" />
        </View>
      </Row>

      <Row title="3. Horizontal ScrollView">
        <ScrollView horizontal contentContainerStyle={styles.row}>
          <Card label="C1" />
          <Card label="C2" />
          <Card label="C3" />
        </ScrollView>
      </Row>

      <Row title="4. Horizontal ScrollView, dropdownMenuMode">
        <ScrollView horizontal contentContainerStyle={styles.row}>
          <Card label="D1" dropdown />
          <Card label="D2" dropdown />
          <Card label="D3" dropdown />
        </ScrollView>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', paddingTop: 80, gap: 40 },
  title: { fontSize: 15, marginBottom: 12, marginHorizontal: 24 },
  row: { flexDirection: 'row', gap: 16, paddingHorizontal: 24 },
  clip: { overflow: 'hidden' },
  card: {
    width: 140,
    height: 80,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { color: '#fff', fontSize: 24, fontWeight: '600' },
});
