import FiltersForm from "../FiltersForm/FiltersForm"

import './Hero.css'

function Hero() {


    return (
        <section className="hero">
            <div className="wrapper">
                <div className="hero__content">
                    <h2>Насладись прогулкой в горах с&nbsp;командой единомышленников</h2>
                    <FiltersForm/>
                </div>
            </div>
        </section>
    )
}

export default Hero