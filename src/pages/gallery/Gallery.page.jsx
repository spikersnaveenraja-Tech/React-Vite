import { Container } from "react-bootstrap"
import { MainContext } from "../../context/gloabl.context"
import { useContext } from "react"


export default function GalleryPage(){

    const {theme,language} = useContext(MainContext)

    console.log('language',language)

    return(
        <>
            {/* <div style={{backgroundColor : theme==='dark'? 'black':'white',color: theme === 'dark' ? 'white' : 'black'}}> */}
            <div className={theme === 'dark' ? 'bg-dark text-white' : 'bg-white text-dark'}>

                <h1>{language === 'tamil' ? 'காட்சியகப் பக்கம்': 'Gallery page'}</h1>
            </div>
        
        </>
    )
}