import type { Metadata } from 'next';
import Calculator from '../../components/Calculator';
export const metadata:Metadata={title:'Stucwerkcalculator',description:'Bereken eenvoudig een richtprijs voor jouw stucwerk.',alternates:{canonical:'/stukadoor/'}};
export default function Page(){return <main id="main"><section className="calc-head"><div className="shell"><div><span className="kicker"><i/> BOUWWONDERS STUCWERK</span><h1>Wat kost jouw stucwerk?</h1><p>Vul je wensen en het aantal vierkante meters in. Je ziet direct een vrijblijvende prijsindicatie, zonder je contactgegevens in te vullen.</p></div><img src="/images/projects/strak-stucwerk.webp" alt="Strak afgewerkte wanden"/></div></section><section className="section shell"><Calculator/></section></main>}
