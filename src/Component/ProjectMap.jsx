import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const markerColor = {
    Sports: "#92A8D1",
    Forests: "green",
    storage: "blue",
    Historical: "#EA5F21",
  Beaches: "#C2B280",
    all: "gray"
};

const ProjectMap = ({ filteredProjects = [] }) => {
    if (!filteredProjects.length) {
        // Optional: render a message if no projects
        return <p>No projects to display</p>;
    }

    return (
        <MapContainer
            center={[20, 0]}
            zoom={2}
            style={{ height: "100vh", width: "100%" }}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {filteredProjects.map(project => {
                // Check that lat/lng exist
                if (project.lat == null || project.lng == null) return null;

                const icon = L.divIcon({
                    className: "custom-marker",
                    html: `
                        <div style="
                            width: 15px;
                            height: 15px;
                            background: ${markerColor[project.type] || "gray"};
                            border-radius: 50%;
                        "></div>
                    `
                });

                return (
                    <Marker
                        key={project.id}
                        position={[project.lat, project.lng]}
                        icon={icon}
                    >
                        <Popup>
                            <b>{project.title}</b><br />
                            {project.location}
                        </Popup>
                    </Marker>
                );
            })}
        </MapContainer>
    );
};

export default ProjectMap;
