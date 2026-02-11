import { StyleSheet, TextInput, TouchableOpacity, Text } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import Header from '@/components/Header';


export default function App() {
  return (
    <ThemedView style={styles.container}>
      {/* Ícono y título */}
      <Header />
      <ThemedText type="title" style={styles.logoText}>UniCampus</ThemedText>
      <ThemedText style={styles.subtitle}>
        Conecta, organiza y aprende mejor
      </ThemedText>

      {/* Formulario */}
      <ThemedView style={styles.form}>
        <ThemedText type="subtitle" style={styles.formTitle}>Iniciar Sesión</ThemedText>
        
        
        <TextInput
          placeholder="tu@universidad.edu"
          style={styles.input}
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Contraseña"
          style={styles.input}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Ingresar</Text>
        </TouchableOpacity>

        <Text style={styles.registerText}>
          ¿No tienes cuenta? <Text style={styles.registerLink}>Regístrate</Text>
        </Text>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'linear-gradient(180deg, #8e2de2, #ff6fd8)', // puedes usar expo-linear-gradient
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 32,
  },
  form: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 20,
  },
  formTitle: {
    fontSize: 20,
    marginBottom: 16,
    color: '#fff',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#6a11cb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  registerText: {
    marginTop: 16,
    textAlign: 'center',
    color: '#fff',
  },
  registerLink: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
