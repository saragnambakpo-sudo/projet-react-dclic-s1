function Programme(props) {
  return (
    <div style={{padding: '10px', margin: '10px'}}>
        <h2>{props.titre}</h2>
        <p>
           <span style={{color:"white", fontSize:"18px"}}>Durée :</span>  {props.duree} semaines
        </p>
        <p>
            <span style={{color:"white", fontSize:"18px"}}>Descriptions :</span>  {props.description}
        </p>

    </div>
  );
}
export default Programme;