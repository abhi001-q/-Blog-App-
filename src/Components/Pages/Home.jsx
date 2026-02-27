import Header from "../Header";
import Search from "../Search";
import IntroPost from "../IntroPost";
import Blogs from "../Blogs";
import Footer from "../Footer";
import GlobalApi from "../../Services/GlobalApi";
import { useState, useEffect } from "react";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const resp = await GlobalApi.getPost();

        const result = resp.data.map((item) => ({
          id: item.id,
          title: item.title,
          desc: item.description,
          coverImage: item.cover_image,
          url: item.url,
          publishedAt: item.published_at,
        }));

        setPosts(result);
      } catch (error) {
        console.log("API Error:", error);
      }
    };
    fetchPost();
  }, []);

  return (
    <div>
      <Header />
      <Search />
      {posts.length > 0 && <IntroPost post={posts[0]} />}
      <Blogs posts={posts} />
      <Footer />
    </div>
  );
}

export default Home;
