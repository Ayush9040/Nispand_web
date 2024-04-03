import './styles.scss';
import { Link, useLocation } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllBlogs, getBlogById } from './detailedBlogApi';

const DetailedBlogPage = () => {
  const location = useLocation();

  const [spanContents, setSpanContents] = useState([]);
  const [numbers, setNumbers] = useState([]);
  const [clickedIndex, setClickedIndex] = useState(null);
  const navigate = useNavigate();

  const [blogDataById, setBlogDataById] = useState([])
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    const getBlogDet = async () => {
      try {
        const { data } = await getBlogById(location.state.itemId);
        setBlogDataById(data.data);
      } catch (err) {
        console.log(err, "err");
      }
    };
    getBlogDet();
  }, [location.state.itemId]);

  console.log(location.state.itemId)
  console.log(blogDataById)

  const removeHtmlTags = (htmlString) => {
    const tempElement = document.createElement("div");
    tempElement.innerHTML = htmlString;
    return tempElement.textContent || tempElement.innerText || "";
  };
  const [sanitizedContent, setSanitizedContent] = useState('');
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
    console.log(elements)
    setClickedIndex(index);
    for (let element of elements) {
      if (element.innerText.includes(number)) {
        console.log(number)
        element.scrollIntoView({ behavior: 'smooth' });
        break;
      }
    }
  };
  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(blogDataById.content, 'text/html');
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
    // const fetchData = async () => {
    //   try {
    //     const response1 = await axios.get(
    //       "https://back-end-preprod.nispand.com/v2/blogs/getall"
    //     );
    //     setData1(response1.data.data);
    //   } catch (error) {
    //     console.error("Error fetching data:", error);
    //   }
    // };

    // fetchData();
    // console.log(data1, 'data1')
    extractSpanContents(doc.body);
    removeStyles(doc.body);

    setSanitizedContent(doc.body.innerHTML);
  }, [blogDataById.content]);

  const getBlogs = async () => {
    try {
      const { data } = await getAllBlogs();
      setBlogs(data.data)
    }
    catch (err) {
      console.log(err, 'err')
    }
  }
  useEffect(() => {
    getBlogs()
  }, [])
  const filteredBlogs = blogs.filter(item => item._id !== location.state.itemId);

  return (


    <div className='details-container'>
      <div className='left-sec'>
        <div className='head' style={{ color: clickedIndex === null ? '#1C3879' : '#8C8C8C' }} >Summary</div>
        {spanContents.slice(0, 3).map((content, index) => (
          <div key={index} className={`span-content ${clickedIndex === index ? 'clicked' : ''}`} id={`spanContent-${index}`}
            onClick={() => scrollToContent(numbers[index], index)} >{content}</div>
        ))}
      </div>
      <div className='right-sec'>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <p className='heading'>{blogDataById.title}</p>
          <span className='heading-btn' onClick={() => (navigate('/blog'))}>Go Back</span>
        </div>
        <img src={blogDataById.coverImage} className='detailed-image' />
        <div className='blog-content' dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
        <div className='related-blog'>
          <div className='head'>Related Blog</div>
          <div className="daily-blogs">
            {filteredBlogs.slice(0, 4).map((item) => (
              <Link to={`/blog/${item._id}`} state={{ itemId: item._id }} style={{ textDecoration: 'none' }}>
                <div className="blogs-sec" key={item._id}  >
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
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>

  );
};
export default DetailedBlogPage;