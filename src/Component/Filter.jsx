const Filter = ({ setFilter}) =>{
    const categories = [
        "All",
        "Historical",
        "Beaches",
        "Mountains",
        "Museums",
        "Forests",
        "Sports"
    ];

    return(
        <div className="sidebar">
            <h3>Tourism</h3>
            {categories.map(cat => (
                <button key={cat} onClick={()=> setFilter(cat)}>
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default Filter