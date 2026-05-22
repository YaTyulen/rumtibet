import './Popular.css'
import StarSvg from '../../assets/icon/star.svg?react'
import Popular1 from '../../assets/popular-1.jpg'
import Popular2 from '../../assets/popular-2.jpg'
import Popular3 from '../../assets/popular-3.jpg'
import Button from '../Inputs/Button/Button'

const POPULAR_DESTINATIONS = [
    {
        name: 'Озеро возле гор',
        description: 'романтическое путешествие',
        all_description: 'Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа Hampden-Sydney, штат Вирджиния, взял одно из самых странных слов в Lorem Ipsum, "consectetur"и занялся его поисками в классической латинской литературе.',
        img: Popular1,
        grade: '4.9',
        price: 480,
    },
    {
        name: 'Ночь в горах',
        description: 'в компании друзей',
        all_description: 'Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа Hampden-Sydney, штат Вирджиния, взял одно из самых странных слов в Lorem Ipsum, "consectetur"и занялся его поисками в классической латинской литературе.',
        img: Popular2,
        grade: '4.5',
        price: 500,
    },
    {
        name: 'Йога в горах',
        description: 'для тех, кто заботится о себе',
        all_description: 'Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа Hampden-Sydney, штат Вирджиния, взял одно из самых странных слов в Lorem Ipsum, "consectetur"и занялся его поисками в классической латинской литературе.',
        img: Popular3,
        grade: '5.0',
        price: 230,
    },
]

function Popular() {

    return (
        <div className='popular'>
            <div className='wrapper'>
                <div className='popular__content'>
                    <div className='popular__headers'>
                        <span className='baige'>по версии отдыхающих</span>
                        <h3>Популярные направления</h3>
                    </div>
                    <div className='popular__carusel'>
                        <div className='popular__carusel-wrapper'>
                            <ul className='popular__list list-reset'>
                                {
                                    POPULAR_DESTINATIONS.map((place) => 
                                        <li className='popular__item' key={place.name}>
                                            <img src={place.img}/>
                                            <div className='popular__item-grade'>
                                                <StarSvg/>
                                                <span>{place.grade}</span>
                                            </div>
                                            <div className='popular__item-description'>
                                                <div className='popular__item-description-wrapper'>
                                                    <div className='popular__item-name'>
                                                        <div>{place.name}</div>
                                                        <p>{place.description}</p>
                                                    </div>
                                                    <div className='popular__item-price'>{place.price} $</div>
                                                </div>
                                                
                                                <div className='popular__item-hidden'>
                                                    <div>{place.all_description}</div>
                                                    <Button>Программа тура</Button>
                                                </div>
                                            </div>
                                        </li>
                                    )
                                }
                            </ul>
                        </div>
                    </div>
                    <Button>Рейтинг направлений</Button>
                </div>
            </div>
        </div>
    )
}

export default Popular
