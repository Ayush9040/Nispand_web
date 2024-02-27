import './styles.scss'
import BlogImage from '../../assets/Icons/BlogImage.svg';
import axios from 'axios';
import { useState,useEffect } from 'react';

const Blog = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await axios.get('https://eaca-180-151-73-106.ngrok-free.app/v2/blogs/getlatest');
            setData(response.data);
          } catch (error) {
            console.error('Error fetching data:', error);
          }
        };
    
        fetchData();
      }, []);
    console.log(data);
    return (
        <div className='blog-wrapper'>
        {/* <img src={BlogImage} alt="Blog Image" /> */}
        <div className='head-container'>
        <div className='main-head'>BLOG</div>
        <div className='sub-head'>Yoga insights, inspiration and wisdom</div>
        </div>
        <div className='posts-sec'>
            <div className='heading'>Featured posts</div>
            <hr />
            <div>
            
            </div>
        </div>
        </div>
    );
};

export default Blog;