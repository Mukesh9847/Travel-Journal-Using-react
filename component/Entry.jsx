export default function Entry(props){
    return(
        <article className="journal">
        <div className="main-img-container">
             <img className="main-img" src={props.data.img.src} alt={props.data.img.alt} />
         </div>
          <div className="container">
             <img className="marker" src="/logos/Marker.jpg" alt="Small red marker icon" />
             <span className="country">{props.data.country}</span>
             <a href={props.data.googleMapsLink} target="_blank" rel="noopener noreferrer">View on Google Maps </a>
        <h2>{props.title}</h2>
        <p className="date">{props.data.dates}</p>
        <p className="text">{props.data.text}</p>

        </div>
        </article>
      
    )
}