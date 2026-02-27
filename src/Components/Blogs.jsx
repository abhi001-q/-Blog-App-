import React from "react";

function Blogs({ posts }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 px-10 md:px-15 lg:px-32">
      {posts.map((post) => (
        <div key={post.id} className="m-4 cursor-pointer">
          <img
            className="w-full rounded-2xl object-cover"
            src={post.coverImage}
            alt={post.title}
          />
          <h3 className="text-red-500 mt-3">{post.title}</h3>
          <h3 className="font-bold mt-1">{post.subtitle}</h3>
          <p className="line-clamp-3 text-gray-400 mt-1">{post.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Blogs;
