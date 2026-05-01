import { Routes, Route } from 'react-router-dom';
import './style.css';

function News() {
    return (
    <p><h1>News</h1></p>
    )
}

function About() {
    return (
    <h1>Южный Федеральный Университет</h1>
    )
}

function Contacts() {
    return (
    <h2>8 (999) 999 - 99 99</h2>
    )
}

export function Main(){
    return (
    <div class="main">
        <div class="main_container">
            <section class="flex-center"><img src="https://img.freepik.com/premium-photo/low-angle-view-traditional-building-against-sky_1048944-12103845.jpg?semt=ais_hybrid" width={200} alt="China"/> </section>
            <article class="flex-center">
                <Routes>
                    <Route path='/news' element={<News />} />
                    <Route path='/about' element={<About />} />
                    <Route path='/contacts' element={<Contacts />} />
                </Routes>
            </article>
            <aside class="flex-center">Pogosian Margarita Armenovna</aside>
        </div>
    </div>
    )
}

export default Main;