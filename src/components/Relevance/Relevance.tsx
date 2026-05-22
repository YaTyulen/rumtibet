import { useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../Inputs/Button/Button'
import TextInput from '../Inputs/TextInput/TextInput'
import './Relevance.css'

const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Relevance() {
    const [email, setEmail] = useState('')
    const [emailError, setEmailError] = useState('')

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!EMAIL_REGEXP.test(email.trim())) {
            setEmailError('Введите корректный e-mail')
            return
        }

        setEmailError('')
    }

    return (
        <div className='relevance'>
            <div className='relevance__content'>
                <div className='relevance__headers'>
                    <span className='baige'>актуально</span>
                    <h3>Получайте полезные рассылки о путешествиях</h3>
                </div>
                <div className='relevance__info'>
                    <div className='relevance__email'>
                        <div className='relevance__input-email'>Введите e-mail адрес</div>
                        <form className='relevance__contanc' noValidate onSubmit={handleSubmit}>
                            <TextInput
                                aria-invalid={Boolean(emailError)}
                                error={emailError}
                                onChange={(event) => {
                                    setEmail(event.target.value)
                                    setEmailError('')
                                }}
                                placeholder='name@domain.ru'
                                type='email'
                                value={email}
                            />
                            <Button type='submit'>Подписаться на новости</Button>
                        </form>
                    </div>
                    <div className='relevance__warning'>
                        подписываясь на новости, вы автоматически соглашаетесь с <a>условиями обработки персональных данных</a> и <a>правилами рекламных рассылок</a>
                    </div>
                </div>
            </div>
            <div className='relevance__background'></div>
        </div>
    )
}

export default Relevance
