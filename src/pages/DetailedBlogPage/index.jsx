import './styles.scss';
import { useLocation } from 'react-router-dom';

const DetailedBlogPage = () => {
    const location = useLocation();
    const altTag = location.state ? location.state.altTag : null;
    return (
        <>
            <div className='heading'>{altTag}</div>
        </>
    );
};
export default DetailedBlogPage;