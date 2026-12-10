
function Promotion(props) {
 return (
    <>
        <h1 style={{fontSize:"1rem", fontFamily:"emoji"}}>Rejoignez le programme D-CLIC de l’OIF pour
            développer vos compétences numériques !
        </h1>
        <h2>
            Bonjour {props.nom}, découvrez la formation D-CLIC !
        </h2>
    </>
 );
}
export default Promotion;