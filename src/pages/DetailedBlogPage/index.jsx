import './styles.scss';
import { useLocation } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const DetailedBlogPage = () => {
  const location = useLocation();
  const altTag = location.state ? location.state.altTag : null;
  const coverImage = location.state ? location.state.coverImage : null;
  const content = location.state ? location.state.content : null;
  const [spanContents, setSpanContents] = useState([]);
  const [numbers, setNumbers] = useState([]);
  const [clickedIndex, setClickedIndex] = useState(null);
  const navigate = useNavigate();

  const fetchDataAndNavigate = async (itemId) => {
    try {
      const authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1NzJhZmI0YmIzOWIzMDAxMjNhNjI3MiIsImlhdCI6MTY3MjIxMjY4MywiZXhwIjoxNzEzNzI0MjAwMDAwfQ.ROBLysO0IfoOGGr9TjoiGlDng42BOpE4gG97Cn-Bpxs";
      console.log(itemId)
      const response3 = await axios.get(`https://back-end-preprod.nispand.com/v2/blogs/getById/${itemId}`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      // Set the fetched data
      console.log(response3.data.data.altTag)
      navigate('/item', {
        state: {
          altTag: response3.data.data.altTag,
          coverImage: response3.data.data.coverImage,
          content: response3.data.data.content,
        },
      })

      // // Navigate to another page
      // history.push('/another-page');
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  const removeHtmlTags = (htmlString) => {
    const tempElement = document.createElement("div");
    tempElement.innerHTML = htmlString;
    return tempElement.textContent || tempElement.innerText || "";
  };
  const [sanitizedContent, setSanitizedContent] = useState('');
  const [data1, setData1] = useState([]);
  const formatDate = (dateString) => {
    const dateObject = new Date(dateString);
    return dateObject.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };
  const scrollToContent = (number, index) => {
    const elements = document.getElementsByClassName('blog-content');
    setClickedIndex(index);
    for (let element of elements) {
      if (element.innerText.includes(number)) {
        element.scrollIntoView({ behavior: 'smooth' });
        break; // Stop searching after scrolling to the first matching element
      }
    }
  };
  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');

    // Remove 'style' attributes from all elements
    const removeStyles = (element) => {
      if (element.hasAttribute('style')) {
        element.removeAttribute('style');
      }

      for (let child of element.children) {
        removeStyles(child);
      }
    };
    
    const extractSpanContents = (element) => {
      if (element.tagName.toLowerCase() === 'strong' && /^\d/.test(element.innerText.trim())) {
        const contentWithoutNumber = element.innerText.trim().replace(/[\d.,()]/g, '');
        const number = element.innerText.trim().match(/^\d+/)[0]; // Extract the number
        setSpanContents((prevContents) => [...prevContents, contentWithoutNumber]);
        setNumbers((prevNumbers) => [...prevNumbers, number]);
      } else {
        if (element.hasAttribute('style')) {
          element.removeAttribute('style');
        }

        for (let child of element.children) {
          extractSpanContents(child);
        }
      }
    };
    const fetchData = async () => {
      try {
        const response1 = await axios.get(
          "https://back-end-preprod.nispand.com/v2/blogs/getall"
        );
        setData1(response1.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
    extractSpanContents(doc.body);
    removeStyles(doc.body);

    setSanitizedContent(doc.body.innerHTML);
  }, [content]);

  return (


    <div className='details-container'>
      <div className='left-sec'>
        <div className='head'style={{ color: clickedIndex === null ? '#1C3879' : '#8C8C8C' }} >Summary</div>
        {spanContents.slice(0, 3).map((content, index) => (
          <div key={index} className={`span-content ${clickedIndex === index ? 'clicked' : ''}`} id={`spanContent-${index}`}
          onClick={() => scrollToContent(numbers[index], index)} >{content}</div>
        ))}
      </div>
      <div className='right-sec'>
        <div className='heading'>{altTag}</div>
        <img src={coverImage} className='detailed-image' />
        {/* <div className='content'>{removeHtmlTags(content)}</div> */}
        <div className='blog-content' dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
        <div className='related-blog'>
          <div className='head'>Related Blog</div>
          <div className="daily-blogs">
            {data1.slice(0, 4).map((item) => (
              <div className="blogs-sec" key={item._id} onClick={() => fetchDataAndNavigate(item._id)} >
                <img
                  src={item.coverImage}
                  alt="Featured images"
                  className="cover-image"
                />
                <div className="content">
                  <div className="feature-head">{item.title}</div>
                  <div className="main-content">
                    {removeHtmlTags(item.content)}
                  </div>
                  <div className="date">{formatDate(item.createdAt)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

  );
};
export default DetailedBlogPage;