import { StyleSheet } from 'react-native';

export const mystyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 75,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems:'center',
    width: 300,
    marginBottom: 30,
  },

  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    fontSize: 18,
    fontWeight: 600,
    color: '#070707'
  },

  showPassword: {
    marginTop: 10,
    alignSelf: 'center',
    fontSize:18,
    fontWeight: 'bold',
    color: '#0a73e3',
  },
  
  card: {
    flex: 1,
    alignSelf: 'flex-start',
    paddingTop: 20,
    marginLeft: 30,
    marginBottom: 30,
  },

  title: {
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#070707',
    paddingTop: 100,
    paddingBottom: 40,
    marginBottom: 30,
  },

  image: {
    width: 25,
    height: 25,
    marginRight: 20,
  },

  button: {
    width: 300,
    height: 50,
    backgroundColor: '#0a73e3',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  buttonPressed: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});