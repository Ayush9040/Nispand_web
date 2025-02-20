import "./styles.scss";
import { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { getAllBlogs } from "./blogApi";
import { Helmet } from 'react-helmet';
const Blog = () => {
  const [visibleItems, setVisibleItems] = useState(4);
  const [blogs, setBlogs] = useState([])
  const [popularBlogs, setPopularBlogs] = useState([])

  const navigate = useNavigate();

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


  const showAllItems = () => {
    setVisibleItems(blogs.length);
  };

  const getBlogs = async () => {
    try {
      const { data } = await getAllBlogs();
      setBlogs(data.data)
    }
    catch (err) {
      console.log(err, 'err')
    }
  }

  const getPopularBlogs = async () => {
    try {
      const { data } = await getAllBlogs();
      setPopularBlogs(data.data.reverse())
    }
    catch (err) {
      console.log(err, 'err')
    }
  }

  useEffect(() => {
    getBlogs();
    getPopularBlogs();
  }, [])

  return (
    <div className="blog-wrapper">
      {/* <Helmet>
        <title>Nispand Blogs - Get deeper Insights</title>
        <meta name="description" content="Get daily inspiration, wisdom, and deeper insights into health and wellbeing." />
      </Helmet> */}
      <div className="head-container">
        <div className="main-head">BLOGS</div>
        <div className="sub-head">Yoga insights, inspiration and wisdom</div>
      </div>
      <div className="posts-sec">
        <div className="heading1">Featured posts</div>
        <hr />
        <div className="featured-posts">
          {blogs.slice(0, 2).map((item) => (
            <Link to={`/blog/${item.slug}`} state={{ itemId: item.slug }} style={{ textDecoration: 'none' }}>
              <div key={item._id}>
                <img
                  src={item.coverImage}
                  alt="Featured images"
                  className="cover-image"
                />
                <p className="feature-head">{item.title}</p>
                <div className="main-content">{removeHtmlTags(item.content)}</div>
                <div className="date">{formatDate(item.createdAt)}</div>
              </div>
            </Link>

          ))}
        </div>
      </div>
      <div className="post-and-popular">
        <div className="posts-sec">
          <div className="heading1">Daily Blog</div>
          <hr />
          <div className="daily-blogs">
            {blogs.slice(0, visibleItems).map((item) => (
              <Link to={`/blog/${item.slug}`} state={{ itemId: item.slug }} style={{ textDecoration: 'none' }}>
                <div className="blogs-sec" key={item._id}>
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
                    <p className="date">{formatDate(item.createdAt)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="posts-sec">
          <div className="heading1">Most Popular</div>
          <hr />
          <div className="daily-blogs">

            {popularBlogs
              // .reverse()
              .slice(0, visibleItems)
              .map((item) => (
                <Link to={`/blog/${item.slug}`} state={{ itemId: item.slug }} style={{ textDecoration: 'none' }}>
                  <div className="blogs-sec" key={item._id}>
                    <div className="content1">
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
      {visibleItems < blogs.length && (
        <button className="see-more-btn" onClick={showAllItems}>
          See More
        </button>
      )}
    </div>
  );
};

export default Blog;
