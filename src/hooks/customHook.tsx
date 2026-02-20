import { useFetch } from "./useFetch";
import { useCounter } from "./useCounter";
import { Card } from "../components/Card";
import Loading from "../components/Loading";

interface Pokemon {
    name:string, 
    sprites : {
        front_default : string,
        front_shiny : string,
        back_default : string
        back_shiny : string,
    }
};

interface Character {
    id: number,
    name : string, 
    species : string, 
    image : string
}

// AL LADO DEL LOADING TENEMOS QUE PONER UN PARENTESIS PARA AGRUPAR LOS ELEMENTOS HTML Y COMPONENTES. EL ONCLICK TIENE QUE EJECUTAR LA FUNCION Y NO SE MANDA A LLAMAR SOLA 
export const CustomHook = () => {

    const {counter, decrement, increment, reset} = useCounter(1);
    // Antes de los dos puntos va el nombre de la propiedad tal como viene en el objeto que devuelve el hook.
    // Después de los dos puntos va el nombre que quieres darle a esa variable en el componente.
    const {data: pokemon, isLoading : isLoadingPokemon} = useFetch<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${counter}`)
    const {data : character, isLoading : isLoadingCharacter} = useFetch<Character>(`https://rickandmortyapi.com/api/character/${counter}`)
    // asumia que era never porque el estado inicial de data es null, y al hacer la petición se actualiza a un objeto de tipo Pokemon. Sin embargo, al usar useState con un tipo genérico, TypeScript no puede inferir automáticamente el tipo de data, por lo que lo infiere como never. Para solucionar esto, se puede proporcionar una anotación de tipo explícita para data, indicando que puede ser de tipo Pokemon o null. 
    return (
        <>
            <h1>Informacion de APIs</h1>
            <div className='card-container' style={{display:"flex", justifyContent:"center", gap:100, marginBottom:60}}>
                <section>
                    <h2>Pokemon</h2>
                    {isLoadingPokemon ? <Loading/> 
                    : pokemon && (<Card 
                        id = {counter} 
                        name = {pokemon.name} 
                        sprites= {[
                            pokemon.sprites.front_default,
                            pokemon.sprites.front_shiny, 
                            pokemon.sprites.back_default, 
                            pokemon.sprites.back_shiny
                    ]}
                    />)}
                </section>
                
                <section>
                    <h2>Personaje de Rick y Morty</h2>
                    {isLoadingCharacter ? <Loading/>
                    : (character ? 
                        (<Card
                        id = {character.id}
                        name = {character.name}
                        sprites = {[
                            character.image
                        ]}
                        />)
                        : null)
                    }
                </section>

            </div>

            <div>
                <button className = 'btn btn-primary' onClick={() => decrement()}>Anterior</button>
                <button className = 'btn btn-primary' onClick={() => reset()}>Reset</button>
                <button className = 'btn btn-primary' onClick={() => increment()}>Siguiente</button>
            </div>

        </>
    )
}