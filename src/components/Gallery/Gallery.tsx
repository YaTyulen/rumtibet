import Button from '../Inputs/Button/Button'
import './Gallery.css'
import ZoomSvg from '../../assets/icon/zoom.svg?react'

import Foto1 from '../../assets/gallery-1.jpg'
import Foto2 from '../../assets/gallery-2.jpg'
import Foto3 from '../../assets/gallery-3.jpg'
import Foto4 from '../../assets/gallery-4.jpg'
import Foto5 from '../../assets/gallery-5.jpg'
import Foto6 from '../../assets/gallery-6.jpg'

const GALLERY = [
    {
        name: '',
        img: Foto1,
        link: '',
    },
    {
        name: '',
        img: Foto2,
        link: '',
    },
    {
        name: '',
        img: Foto3,
        link: '',
    },
    {
        name: '',
        img: Foto4,
        link: '',
    },
    {
        name: '',
        img: Foto5,
        link: '',
    },
    {
        name: '',
        img: Foto6,
        link: '',
    },
]

function Gallery(){
    return (
        <div className='gallery'>
            <div className='wrapper'>
                <div className='gallery__content'>
                    <div className='gallery__headers'>
                        <span className='baige'>фото-отчет</span>
                        <h3>Делимся впечатлениями</h3>
                    </div>

                    <div className='gallery__block'>
                        <div className='gallery__block-wrapper'>
                            <ul className='gallery__list list-reset'>
                                {
                                    GALLERY.map((photo) => 
                                        <li className='gallery__item'>
                                            <img src={photo.img} alt={photo.name}/>
                                            <div className='gallery__item-zoom'>
                                                <ZoomSvg/>
                                            </div>
                                        </li>
                                    )
                                }
                            </ul>
                        </div> 
                    </div>

                    <div className='gallery__button'>
                        <Button>Наш Pinterest</Button>
                    </div>
                    
                </div>

            </div>
        </div>
    )
}

export default Gallery