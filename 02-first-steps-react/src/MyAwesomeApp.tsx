const name = 'Kobayashi';
const lastName = 'Kun';

const favGames = ['Zelda', 'Mario Kart', 'Pokemon'];

const isActive = true;

const address = {
  city: 'dracula',
  zipcode: 123
};


export function MyAwesomeApp() {

  // *  solo funciones y estados cambiantes * * 

  return (
    <>
      {/* //! imprimir variables comunes *-- */}
      <h1> {name} </h1>
      <h3> {lastName} </h3>

      {/* //! imprimir un arreglo *-- */}
      <p> {favGames.join(', ')} </p>

      {/* //! imprimir un objeto *-- */}

      <p> {JSON.stringify(address)} </p>

      {/* //! boleean */}
      <h1> {isActive ? 'Activo' : 'No Activo'} </h1>


    </>
  );
}

