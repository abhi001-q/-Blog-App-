import React from "react";

function IntroPost({ post }) {
  if (!post) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols2 mt-10 px-10 md:px-15 lg:px-32 gap-8">
      <img
      className='rounded-lg object-cover w-full h-full'
        src={post.coverImage || "https://via.placeholder.com/800x400"}
        alt={post.title}
      />

      <div className="p-6">
        <p className='text-red-500'>{new Date(post.publishedAt).toDateString()}</p>

        <h2 className='text-[23px] font-bold mt-5 '>{post.title}</h2>

        <h4 className='line-clamp-6 text-gray-400'>{post.desc}</h4>

        <a className='w-40 h-12 rounded-full bg-red-500 text-white flex items-center justify-center mt-5  ' href={post.url} target="_blank" rel="noopener noreferrer">
          Read More →
        </a>
      </div>
    </div>
  );
}

export default IntroPost;
