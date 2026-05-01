import { NavLink } from 'react-router-dom';
import './style.css';

const setActive = ({isActive}) => (isActive ? "active" : "");

export function Head(){
    return <div className="header" >
        <nav className="nav-container">
            <NavLink to="/news">Новости</NavLink>
            <NavLink to="/about">О проекте</NavLink>
            <NavLink to="/contacts">Контакты</NavLink>

        </nav>
    </div>
}

export default Head;