import Button from '../Inputs/Button/Button'
import './Offer.css'
import Guide from '../../assets/icon/guide.svg'
import Safety from '../../assets/icon/safety.svg'
import Price from '../../assets/icon/price.svg'
import Offer1 from '../../assets/offer-1.jpg'
import Offer2 from '../../assets/offer-2.jpg'
import Offer3 from '../../assets/offer-3.jpg'
import Offer4 from '../../assets/offer-4.jpg'


function Offer() {
    return (
        <section className='offer'>
            <div className='wrapper'>
                <div className='offer__content'>
                    <div className='offer__description'>
                        <span className='baige'>наше предложение</span>
                        <h3>Лучшие программы для тебя</h3>
                        <div className='offer__text'>Его корни уходят в один фрагмент классической латыни 45 года н.э., 
                            то есть более двух тысячелетий назад. Ричард МакКлинток, 
                            профессор латыни из колледжа.
                        </div>
                        <ul className='offer__list list-reset'>
                            <li className='offer__item'>
                                <img className='offer__item-image' src={Guide}/>
                                <div className='offer__item-description'>
                                    <div className='offer__item-header'>Опытный гид</div>
                                    <div className='offer__item-text'>Для современного мира базовый вектор развития предполагает независимые способы реализации 
                                        соответствующих условий активизации.</div>
                                </div>
                            </li>
                            <li className='offer__item'>
                                <img className='offer__item-image' src={Safety}/>
                                <div className='offer__item-description'>
                                    <div className='offer__item-header'>Безопасный поход</div>
                                    <div className='offer__item-text'>Для современного мира базовый вектор развития предполагает независимые способы реализации 
                                        соответствующих условий активизации.</div>
                                </div>
                            </li>
                            <li className='offer__item'>
                                <img className='offer__item-image' src={Price}/>
                                <div className='offer__item-description'>
                                    <div className='offer__item-header'>Лояльные цены</div>
                                    <div className='offer__item-text'>Для современного мира базовый вектор развития предполагает независимые способы реализации 
                                        соответствующих условий активизации.</div>
                                </div>
                            </li>
                        </ul>
                        
                        <div className='button-wrapper'>
                            <Button>Стоимость программ</Button>
                        </div>
                        
                    </div>
                    <div className='offer__media'>
                        <div className='offer__foto'>
                            <img src={Offer1}/>
                        </div>
                        <div className='offer__foto'>
                            <img src={Offer2}/>
                        </div>
                        <div className='offer__foto'>
                            <img src={Offer3}/>
                        </div>
                        <div className='offer__foto'>
                            <img src={Offer4}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
    
}

export default Offer