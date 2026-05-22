import Button from '../Inputs/Button/Button'
import Blog1 from '../../assets/blog-1.jpg'
import Blog2 from '../../assets/blog-2.jpg'
import Blog3 from '../../assets/blog-3.jpg'
import Blog4 from '../../assets/blog-4.jpg'
import './Blog.css'


const BLOG_LIST = [
    {
        name: 'Красивая Италия, какая она в реальности?',
        img: Blog1,
        description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации',
        date: '01/04/2023',
    },
    {
        name: 'Долой сомнения! Весь мир открыт для вас!',
        img: Blog2,
        description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации',
        date: '01/04/2023',
    },
    {
        name: 'Как подготовиться к путешествию в одиночку?',
        img: Blog3,
        description: 'Для современного мира базовый вектор развития предполагает',
        date: '01/04/2023',
    },
    {
        name: 'Индия ... летим?',
        img: Blog4,
        description: 'Для современного мира базовый',
        date: '01/04/2023',
    },
]


function Blog() {
    return (
        <div className='blog'>
            <div className='wrapper'>
                <div className='blog__content'>
                    <div className='blog__headers'>
                        <span className='baige'>делимся впечатлениями</span>
                        <h3>Блог о путешествиях</h3>
                    </div>
                    <div className='blog__carusel'>
                        <div className='blog__carusel-wrapper'>
                            <ul className='blog__list list-reset'>
                                {
                                    BLOG_LIST.map((blog) => 
                                        <li className='blog__item'>
                                            <div className='blog__image'>
                                                <img src={blog.img}/>
                                            </div>
                                            <div className='blog__description'>
                                                <p>{blog.name}</p>
                                                <div>{blog.description}</div>
                                                <div className='blog__other'>
                                                    <div className='blog__date'>{blog.date}</div>
                                                    <span>читать статью</span>
                                                </div>
                                            </div>
                                        </li>
                                    )
                                }
                            </ul>
                        </div>
                    </div>
                    <Button>Другие материалы</Button>
                </div>
            </div>
        </div>
    )
}

export default Blog