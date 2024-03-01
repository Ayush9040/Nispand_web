import "./styles.scss";
import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';

const Blog = () => {
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [visibleItems, setVisibleItems] = useState(4);
  const navigate=useNavigate();
  const formatDate = (dateString) => {
    const dateObject = new Date(dateString);
    return dateObject.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };
  const removeHtmlTags = (htmlString) => {
    const tempElement = document.createElement("div");
    tempElement.innerHTML = htmlString;
    return tempElement.textContent || tempElement.innerText || "";
  };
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
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://back-end-preprod.nispand.com/v2/blogs/getlatest"
        );
        const response1 = await axios.get(
          "https://back-end-preprod.nispand.com/v2/blogs/getall"
        );
        

        setData(response.data.data);
        setData1(response1.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
  console.log(data);
  console.log(data1);
  const showAllItems = () => {
    setVisibleItems(data1.length);
  };
  return (
    <div className="blog-wrapper">
      <div className="head-container">
        <div className="main-head">BLOG</div>
        <div className="sub-head">Yoga insights, inspiration and wisdom</div>
      </div>
      <div className="posts-sec">
        <div className="heading1">Featured posts</div>
        <hr />
        <div className="featured-posts">
          {data.map((item) => (
            <div key={item._id} onClick={() => fetchDataAndNavigate(item._id)}>      
              <img
                src={item.coverImage}
                alt="Featured images"
                className="cover-image"
              />
              <p className="feature-head">{item.title}</p>
              <div className="main-content">{removeHtmlTags(item.content)}</div>
              <div className="date">{formatDate(item.createdAt)}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="post-and-popular">
        <div className="posts-sec">
          <div className="heading1">Daily Blog</div>
          <hr />
          <div className="daily-blogs">
            {data1.slice(0, visibleItems).map((item) => (
              <div className="blogs-sec" key={item._id}  onClick={() => fetchDataAndNavigate(item._id)}>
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
        <div className="posts-sec">
          <div className="heading1">Most Popular</div>
          <hr />
          <div className="daily-blogs">
            {data1
              .slice(0, visibleItems)
              .reverse()
              .map((item) => (
                <div className="blogs-sec" key={item._id}  onClick={() => fetchDataAndNavigate(item._id)}>
                  <div className="content1">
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
      {visibleItems < data1.length && (
        <button className="see-more-btn" onClick={showAllItems}>
          See More
        </button>
      )}
    </div>
  );
};

export default Blog;
