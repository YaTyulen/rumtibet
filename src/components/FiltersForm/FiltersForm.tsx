import Button from '../Inputs/Button/Button'
import DataInput from '../Inputs/DataInput/DataInput'
import SelectInput from '../Inputs/SelectInput/SelectInput'
import './FiltersForm.css'

function FiltersForm() {

    const locationOptions=[
        {
            label: <div className='location'>Алтай</div>,
            value: 'Алтай'
        },
        {
            label: <div className='location'>Байкал</div>,
            value: 'Байкал'
        },
        {
            label: <div className='location'>Алаколь</div>,
            value: 'Алаколь'
        },
        {
            label: <div className='location'>Уральские горы</div>,
            value: 'Уральские горы'
        },
    ]

    const countOptions = [
        {
            label: <div>4</div>,
            value: '4'
        },
        {
            label: <div>5</div>,
            value: '5'
        },
        {
            label: <div>6</div>,
            value: '6'
        },
        {
            label: <div>7</div>,
            value: '7'
        },
    ]

    return(
        <div className="filters-form">
            <div className='filters-form__content'>
                <SelectInput options={locationOptions} placeholder='Локации для тура' signature='выберите из списка'/>
                <DataInput/>
                <SelectInput options={countOptions} placeholder='Участники' signature='минимум 4 человека'/>
                <Button variant = 'secondary'>Найти программу</Button>
            </div>
        </div>
    )
}

export default FiltersForm