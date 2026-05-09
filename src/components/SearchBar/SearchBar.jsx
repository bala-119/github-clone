import { useState } from "react";
import "./SearchBar.css";
function SearchBar({onSearch})
{
    const [username,setUsername ] = useState("");

    function handleSubmit(e)
    {
        e.preventDefault();
        if(!username.trim()) return;

        onSearch(username);
        setUsername("");
    }


    return(
        <form onSubmit={handleSubmit} className="search-form">
            <input 
             type="text"
             placeholder="Enter github username" 
             value={username}
             onChange={(e)=> setUsername(e.target.value)}
             />

             <button type="submit">
                Search
             </button>
        </form>
    )
}

export default SearchBar;