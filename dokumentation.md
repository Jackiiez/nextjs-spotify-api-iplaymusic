# Dokumentation for iplaymusic
# Jackie Hansen
# tech stack
* Nextjs
* React
* Tailwind
* Sass
* React icons
* Web api fra Spotify





## code example
Src/Component/Featured 
```jsx
"use client"
import { useEffect, useState } from "react";
import "../style/albums.scss";
export default function Realeases() {

    const [cinemas, setCinemas] = useState([]);

    useEffect(() => {
        fetch('/releases.json')
            .then(response => response.json())
            .then(data => setCinemas(data))
            .catch(error => console.error('Error fetching cinemas:', error));
    }, []);

    return (
        <div className='cinemas'>
           <div className="content-div">
          <h2>New releases</h2>
            <p>View all</p>
           </div>
            <ul className="newrealeases-ul">
                {cinemas.map((cinema, index) => (
                    <li key={index}>
                        <img className='placeholders' src={cinema.picture} alt={`${cinema.name} Picture`} />
                        <div className="cinema__div">  <h2 className='cinemaname'>{cinema.name}</h2>
                            <p className='cinematext'> {cinema.duration}</p></div>
                    </li>
                ))}
            </ul>
        </div>
    );
};


```

    vi får array fra usestate som er et react hook. arrayet indholder 2 dele array del 1 er et state, array del 2 er en sætter til dette state. 
    Usestate tager i mod et argument "initialstate" som er værdien for statet ved start.

    useEffect er en react funtion so vi wrapper vores. useeffefct køre efter første render,(mount>render så køre "useeffect" state mount>render igen)

*vis en værdi i dependecy arrayet bliver ændret køre useEffect igen***