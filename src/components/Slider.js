import React, { useEffect, useState } from 'react'

function Slider() {
    const [activeSlide, setActiveSlide] = useState(0)
    const [slide, setSlide] = useState()
    const [slides, setSlides] = useState([
        'https://www.futuremovieshop.fi/images/banners/venom-thelastdance_pre-order_940x500_ENG%20(1).jpg',
        'https://www.futuremovieshop.fi/images/banners/saturdaynight_clean_940x500.jpg',
        'https://www.futuremovieshop.fi/images/banners/gladiator2_clean_940x500_ENG%20(1).jpg',
    ])

    useEffect(() => {
        const slideAnimation = setInterval(() => {
            setActiveSlide(activeSlide => { return (activeSlide < (slides.length - 1)) ? activeSlide+=1 : 0});
        }, 5000)

        return () => {
            clearInterval(slideAnimation)
        }
    }, [])
                

    useEffect(() => {
        setSlide(slides[activeSlide])
    }, [activeSlide])

    return (
    <div className=''>
        {
            slide && <img src={slide} className="w-full" />
        }
    </div>
    )
}

export default Slider