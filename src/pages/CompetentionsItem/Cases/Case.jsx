import icon from '../../../assets/icons/more.svg'
import { Link } from 'react-router-dom';
import './Case.css'

function Case({ data }) {
    return (
        <div className='competention_case' style={{ backgroundImage: `url(${data.img})` }}>
            <Link to={"somewere"} className='bannerProject__link image-case-alter'>
                {data.name} <img src={icon} alt="arrow" className='bannerProject__link-icon' />
            </Link>
        </div>
    );
}

export default Case;