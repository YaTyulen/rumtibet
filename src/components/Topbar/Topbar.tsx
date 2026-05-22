import Button from '../Inputs/Button/Button'
import LogoSvg from '../../assets/icon/logo.svg?react'
import BurgerSvg from '../../assets/icon/burger.svg?react'
import CloseSvg from '../../assets/icon/close.svg?react'
import './Topbar.css'
import { useState } from 'react'

const BLOCKS = [
    {
        name: 'Главная',
        link: '',
    },
    {
        name: 'Про гида',
        link: '',
    },
    {
        name: 'Программа тура',
        link: '',
    },
    {
        name: 'Стоимость',
        link: '',
    },
    {
        name: 'Блок',
        link: '',
    },
    {
        name: 'Контакты',
        link: '',
    },
]

function Topbar() {
    const [activeMenu, setActiveMenu] = useState(false)

    const handleOpenMenu = () => {
        setActiveMenu(true)
    }

    const handleCloseMenu = () => {
        setActiveMenu(false)
    }

    return (
        <div className="topbar">
            <div className='topbar__wrapper'>
                <div className='topbar__logo'>
                    <LogoSvg className='logo-svg' width={137} height={72} title="Румтибет" />
                    <BurgerSvg className={activeMenu ? 'burger-svg--hidden' : 'burger-svg'} width={21} height={18} onClick={() => handleOpenMenu()}/>
                </div>
                <div className={activeMenu ? 'topbar__menu topbar__menu--active' : 'topbar__menu '}>
                    <CloseSvg className='close-svg' onClick={() => handleCloseMenu()}/>
                    <ul className='topbar__list list-reset'>
                        {
                            BLOCKS.map((block) => <li className='topbar__item'>{block.name}</li>)
                        }
                    </ul>
                    <Button>Консультация</Button>
                </div>
            </div>
        </div>
    )
}

export default Topbar


