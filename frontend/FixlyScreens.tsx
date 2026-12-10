import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

type Screen = 'request' | 'workers' | 'confirmation';
type Service = 'Plumbing' | 'Electrical' | 'Appliance';
type Worker = { name: string; service: Service; miles: number; rating: string };

const services: Service[] = ['Plumbing', 'Electrical', 'Appliance'];
// Fixture order is for display. Distances do not use the entered address.
const workers: Worker[] = [
  { name: 'Alex R.', service: 'Plumbing', miles: 1.2, rating: '4.8' },
  { name: 'Sam K.', service: 'Plumbing', miles: 2.4, rating: '4.9' },
  { name: 'Lee M.', service: 'Electrical', miles: 1.8, rating: '4.7' },
  { name: 'Jo T.', service: 'Electrical', miles: 3, rating: '4.9' },
];

function Action({ label, onPress }: { label: string; onPress: () => void }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={styles.action}>
    <Text style={styles.actionText}>{label}</Text>
  </Pressable>;
}

export default function FixlyScreens() {
  const [screen, setScreen] = useState<Screen>('request');
  const [service, setService] = useState<Service>('Plumbing');
  const [address, setAddress] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Worker | null>(null);
  const matches = workers.filter(worker => worker.service === service);

  function findWorkers() {
    if (!address.trim() || !details.trim()) {
      setError('Enter the service address and describe the problem.');
      return;
    }
    setError('');
    setScreen('workers');
  }

  function newRequest() {
    setSelected(null);
    setService('Plumbing');
    setAddress('');
    setDetails('');
    setError('');
    setScreen('request');
  }

  return <ScrollView key={screen} contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
    <Text style={styles.brand}>Fixly   /   Customer</Text>
    {screen === 'request' && <>
      <Text accessibilityRole="header" style={styles.title}>Service Request</Text>
      <Text style={styles.label}>Service category</Text>
      <View style={styles.row}>{services.map(item =>
        <Pressable key={item} accessibilityRole="radio" accessibilityState={{ checked: item === service }}
          onPress={() => setService(item)} style={[styles.chip, item === service && styles.active]}>
          <Text style={item === service ? styles.actionText : undefined}>{item}</Text>
        </Pressable>)}</View>
      <Text style={styles.label}>Service address</Text>
      <TextInput accessibilityLabel="Service address" style={styles.field} value={address}
        onChangeText={setAddress} placeholder="Example: 12 Main Street" />
      <Text style={styles.label}>What needs fixing?</Text>
      <TextInput accessibilityLabel="What needs fixing?" multiline style={[styles.field, styles.notes]}
        value={details} onChangeText={setDetails} placeholder="Describe the problem" />
      {!!error && <Text accessibilityRole="alert">{error}</Text>}
      <Action label="Find available workers" onPress={findWorkers} />
    </>}
    {screen === 'workers' && <>
      <Text accessibilityRole="header" style={styles.title}>Available Workers</Text>
      <Text>{service} · {address.trim()}</Text>
      <Text>Sample availability</Text>
      {matches.map(worker => <View key={worker.name} style={styles.card}>
        <Text style={styles.name}>{worker.name}</Text>
        <Text>{worker.service} · {worker.miles} mi away · {worker.rating}/5</Text>
        <Action label={'Request ' + worker.name} onPress={() => {
          setSelected(worker);
          setScreen('confirmation');
        }} />
      </View>)}
      {matches.length === 0 && <Text>No sample workers are available for this service.</Text>}
      <Action label="Edit service request" onPress={() => setScreen('request')} />
    </>}
    {screen === 'confirmation' && selected && <>
      <Text accessibilityRole="header" style={styles.title}>Booking Confirmation</Text>
      <View style={styles.card}>
        <Text style={styles.name}>Awaiting worker acceptance</Text>
        <Text>Requested worker: {selected.name}</Text>
        <Text>Service: {service}</Text>
        <Text>Address: {address.trim()}</Text>
        <Text>Problem: {details.trim()}</Text>
      </View>
      <Text>Prototype only. This request stays on this device during the demo.</Text>
      <Action label="Start a new request" onPress={newRequest} />
    </>}
  </ScrollView>;
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, backgroundColor: '#fafafa', paddingHorizontal: 22, paddingTop: 60, paddingBottom: 42, gap: 14 },
  brand: { fontSize: 16, fontWeight: '700', color: '#555' },
  title: { fontSize: 32, fontWeight: '700', color: '#171717', marginVertical: 10 },
  label: { fontSize: 17, fontWeight: '600' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 46, justifyContent: 'center', paddingHorizontal: 12, borderWidth: 1, borderRadius: 6 },
  active: { backgroundColor: '#292929' },
  field: { minHeight: 48, backgroundColor: 'white', borderColor: '#777', borderWidth: 1, borderRadius: 6, padding: 12, fontSize: 16 },
  notes: { minHeight: 90, textAlignVertical: 'top' },
  action: { minHeight: 48, justifyContent: 'center', alignItems: 'center', backgroundColor: '#292929', padding: 12, borderRadius: 6 },
  actionText: { color: '#fff', fontWeight: '600' },
  card: { padding: 16, gap: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: '#aaa', borderRadius: 8 },
  name: { fontSize: 20, fontWeight: '700' },
});
