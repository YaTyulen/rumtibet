import './Footer.css'
import ArrowSvg from '../../assets/icon/arrow.svg?react'
import TelegramSvg from '../../assets/icon/telegram.svg?react'
import VkSvg from '../../assets/icon/vk.svg?react'
import PintSvg from '../../assets/icon/pinterest.svg?react'
import SkypeSvg from '../../assets/icon/skype.svg?react'

const SERVICES = [
    {
        name: 'Прогулки в горы летом',
        link: '',
    },
    {
        name: 'Зимние походы в горы',
        link: '',
    },
    {
        name: 'Посещение храмов в горах',
        link: '',
    },
    {
        name: 'Экстремальные виды туризма',
        link: '',
    },
    {
        name: 'Походы в джунглях Амазонии',
        link: '',
        isNew: true,
    },
    {
        name: 'Поездка в Африку',
        link: '',
    },
]

const ARTICLES = [
    {
        name: 'Как собраться в долгий поход?',
        link: '',
    },
    {
        name: 'Жизненно важные предметы для похода',
        link: '',
    },
    {
        name: 'Медицинская страховка, гарантии безопасности',
        link: '',
    },
    {
        name: 'Если Вы врач - загляните сюда',
        link: '',
    },
]

function Footer() {
    return (
        <div className='footer'>
            <div className='footer__top'>
                <div className='wrapper'>
                    <div className='footer__content'>
                        <div className='footer__col'>
                            <h4>Компания «РумТибет»</h4>
                            <div className='footer__description'>
                                Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа Hampden-Sydney.
                            </div>
                            <div className='footer__contact'>
                                <a href="mailto:info@domain.com">info@domain.com</a>
                                <a href="tel:+71234567890">+7 (123) 456-78-90</a>
                            </div>
                            <div className='footer__social'>
                                <ul className='social-list list-reset'>
                                    <li className='social-list__item'><TelegramSvg/></li>
                                    <li className='social-list__item'><VkSvg/></li>
                                    <li className='social-list__item'><PintSvg/></li>
                                    <li className='social-list__item'><SkypeSvg/></li>
                                </ul>
                            </div>
                        </div>
                        <div className='footer__col'>
                            <div className='footer__header'>Наши услуги</div>
                            <ul className='footer-services list-reset'>
                                {
                                    SERVICES.map((service) => 
                                        <li className='footer-services__item'>
                                            <ArrowSvg/>
                                            <a>{service.name}</a>
                                            {service.isNew && <div className='new-baige'>new</div>}
                                        </li>
                                    )
                                }
                                
                            </ul>
                        </div>
                        <div className='footer__col'>
                            <div className='footer__header'>Важно для путешествий</div>
                            <ul className='footer__articles list-reset'>
                                {
                                    ARTICLES.map((article) => 
                                        <li className='article__item'>
                                            <ArrowSvg/>
                                            <a>{article.name}</a>
                                        </li>
                                    )
                                }
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className='footer__bottom'>
                <div className='wrapper'>
                    <div className='footer__bottom-content'>
                        <div>ИП Константинопольский К.К., 2023</div>
                        <a>Политика обработки персональных данных</a>
                    </div>
                </div>
            </div>
        </div>
        
    )
}

export default Footer
