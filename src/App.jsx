import { useState } from "react"
import Search from "./Components/Search.jsx"

const App = () => {
  
  const [searchTerm, setSearchTerm] = useState("")  
    
  return (
    <main>
        <div className="pattern"/>

        <div className="wrapper">
            <header>
                <img src="hero-img.png" alt="Hero Image" />
                <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without The Hassel</h1>
                <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
                <h1>{searchTerm}</h1>
            </header>
        </div>
    </main>
  )
}

export default App
