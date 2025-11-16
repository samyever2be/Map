import { useState } from 'react';
import "leaflet/dist/leaflet.css";
import Filter from './Component/Filter';
import ProjectMap from './Component/ProjectMap';

const projects = [
  { id: 1, title: "Scotwind", location: "Scotland", type: "Beaches", lat: 56.4907,  lng: -4.2026 },
  { id:2,title: "Canada Tourism", location: "Canada", type: "Museums", lat: 52.3945, lng: -106.6844 },
  { id: 3,title: "Baltic", location: "Baltic Sea",  type: "Mountains", lat: 54.5,  lng: 19.0  },
  { id: 4,title: "Big Temple",location: "India, Tamil NaduThanjavur", type: "Historical",lat: 10.786999, lng: 79.137825 },
  { id: 5,title: "Amazon",location: "Brazil",type: "Forests", lat: -14.235004, lng: -51.925282 },
  { id: 7, title: "Beach of La Concha", location: "Spain", type: "Beaches",lat: 40.463669, lng: -3.749220 },
  { id: 8, title: "Mount Elbrus", location: "Russia", type: "Sports",lat: 61.524010, lng: 105.318756 },
  { id: 9, title: "The Pyramids of Giza", location: "Egypt", type: "Historical",lat: 26.820553, lng: 30.802498 },
  { id: 10, title: "Congo Basin", location: "Africa", type: "Forests",lat: -8.783195, lng: 34.508522 }
  
];

function App() {
  const [filter, setFilter] = useState("all");

  const filteredProjects  = filter === "all" 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Filter setFilter={setFilter}/>
      <div style={{ flex: 1 }}>
        {/* Pass the correct prop name and value */}
        <ProjectMap filteredProjects={filteredProjects}/>
      </div>
    </div>
  )
}

export default App;
