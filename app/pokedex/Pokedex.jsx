import { Image, StatusBar, StyleSheet, Text, View } from "react-native";
import axios from "axios";

export default function Pokedex() {

  const showPokemons = async () => {
    const urlApi = 'https://pokeapi.co/api/v2/pokemon?limit=20';
    const response= await axios.get(urlApi); 
    const result = await Promise.all(
      response.data.results.map(async (pokemon) => {
        try {
          const pokemonDetail = await axios.get(pokemon.url);
          return {
            id: pokemonDetail.data.id,
            name: pokemon.name,
            types: pokemonDetail.data.types.map(type => type.type.name),
          }
        } catch (error) {
          console.log('Error al traer datos');
          return error;
          
        }
        
      }))
      return {...response.data, result}
    }
    const {data, isLoading, isError, error} = useQuery({
      queryKey: ['pokemons'],
      queryFn: showPokemons
    });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.text}>Pokedex</Text>
      <Image
        source={require("@/assets/images/Pokeball.webp")} 
        style={styles.img}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    flex: 1,
    backgroundColor: "#000",
  },
  text: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 50,
    paddingLeft: 20,
  },
  img: {
    position: "absolute",
    width: 300,
    height: 300,
    top: -30,
    right: -100,
    opacity: 0.3,
  },
});