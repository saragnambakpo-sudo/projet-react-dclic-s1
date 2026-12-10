import { } from 'react'
import Promotion from './components/promotion'
import Formation from './components/formation'
import Programme from './components/programme'
import './App.css'

function App() {

  return (
    <>
      <Promotion nom="John"/>
      <div>
        <Formation titre="Développement Web" description="Apprenez HTML, CSS, JS avec D-CLIC" />
        <Formation titre="Mobile" description="Créez des applications mobiles modernes" />
      </div>
      <div>
        <Programme titre="Sport & Bien-être" duree="04" description="Un programme quotidien sans matériel conçu pour améliorer votre endurance, renforcer vos muscles et retrouver votre énergie" />
        <Programme titre="Initiation au Design UI/UX avec Figma" duree="02" description="Maîtrisez les bases de l'ergonomie web et apprenez à dessiner des maquettes modernes et attractives pour vos sites et applications" />  
        <Programme titre="Anglais Professionnel et Conversationnel" duree="17" description="Développez votre aisance à l'oral, enrichissez votre vocabulaire technique et gagnez en confiance lors de vos réunions internationales." />
        <Programme titre="Marketing Digital" duree="06" description="Apprenez à créer des campagnes marketing efficaces et à analyser les performances de vos actions pour maximiser votre impact en ligne." />
        <Programme titre="Data Science et Analyse de Données" duree="08" description="Découvrez les techniques de collecte, de traitement et d'analyse des données pour prendre des décisions éclairées et basées sur les données." />
      </div>

    </>
  )
}

export default App
