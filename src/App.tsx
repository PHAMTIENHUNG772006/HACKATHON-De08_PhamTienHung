import { useEffect, useState } from 'react'
import Header from './components/Header';
import Body from './components/Body';

 export interface Film {
  id:number;
  name:string;
  code:number;
   time: string;
}

function App() {

  const [films, setFilms] = useState<Film[]>(() => {
     const saved = localStorage.getItem("films");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
      localStorage.setItem("films", JSON.stringify(films))
  },[films])

  return (
    <>
     <Header films={films} setFilms={setFilms}></Header>
     <Body films={films} setFilms={setFilms}></Body>
    </>
  )
}

export default App
