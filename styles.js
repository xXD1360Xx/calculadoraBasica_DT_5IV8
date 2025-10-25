import { StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';
const { width } = Dimensions.get('window');

const escalaWeb = Platform.OS === 'web' ? 0.83 : 1; // ⬅️ Ajuste global (puedes bajar a 0.75 si aún es muy grande)

export default StyleSheet.create({
  fondo: { flex: 1 },

  contenedorPrincipal: {
    flex: 1,
    alignItems: 'center',
    paddingTop: StatusBar.currentHeight || 20,
    width: Platform.OS === 'web' ? 330 * escalaWeb : width,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
    padding: 12 * escalaWeb,
    marginVertical: Platform.OS === 'web' ? '1%' : 0,
  },

  resultado: {
    fontSize: 45 * escalaWeb,
    color: '#e5d1ff',
    fontWeight: 'bold',
    textShadowColor: '#a64dff',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    lineHeight: 60 * escalaWeb,
    textAlign: 'right',
    paddingVertical: 10 * escalaWeb,
  },

  contenedorResultado: {
    width: '100%',
    minHeight: 90 * escalaWeb,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 20 * escalaWeb,
    paddingVertical: 5 * escalaWeb,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 10 * escalaWeb,
    marginBottom: 30 * escalaWeb,
  },

  filaBorrar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  fila: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  boton: {
    width: 90 * escalaWeb,
    height: 70 * escalaWeb,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 6 * escalaWeb,
    borderRadius: 35 * escalaWeb,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: '#b266ff',
  },

  textoBoton: {
    fontSize: 30 * escalaWeb,
    color: '#f0e0ff',
    fontWeight: 'bold',
  },

  botonBorrar: {
    width: 90 * escalaWeb,
    height: 70 * escalaWeb,
    backgroundColor: 'rgba(150, 10, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 6 * escalaWeb,
    borderRadius: 35 * escalaWeb,
  },

  botonResultado: {
    width: 295 * escalaWeb,
    height: 70 * escalaWeb,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#8a2be2',
    borderRadius: 40 * escalaWeb,
    shadowColor: '#bf8cff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
});
