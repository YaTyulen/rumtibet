import Button from '../Inputs/Button/Button'
import Foto from '../../assets/foto-about.png'
import Preview from '../../assets/preview.png'
import PlaySvg from '../../assets/icon/play.svg?react'
import './About.css'

function About() {

    return (
        <section className="about">
            <div className="wrapper">
                <div className='about__content'>
                    <div className='about__media'>
                        <div className='about__foto'>
                            <img src={Foto}/>
                        </div>
                        <div className='about__preview'>
                            <img src={Preview}/>
                            <div className='about__play'>
                                <PlaySvg/>
                            </div>
                        </div>
                    </div>
                    <div className='about__description'>
                        <span className='baige'>о нашем походе</span>
                        <h3>Исследуйте все горные массивы мира вместе с нами</h3>
                        <div className='about__text'>
                            Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух 
                            тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа Hampden-Sydney, штат Вирджиния, 
                            взял одно из самых странных слов в Lorem Ipsum, "consectetur"и занялся его поисками в классической 
                            латинской литературе.
                        </div>
                        <Button>Программа тура</Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About