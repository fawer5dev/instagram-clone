import { Link } from 'react-router-dom';
import { FiHeart, FiMessageCircle } from 'react-icons/fi';
import { postService } from '../services/postService';

const PostGrid = ({ posts }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No posts yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1 md:gap-7">
      {posts.map((post) => (
        <Link
          key={post._id}
          to={`/p/${post._id}`}
          className="aspect-square relative group"
        >
          <img
            src={postService.getImageUrl(post.image)}
            alt={post.caption || 'Post'}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex items-center gap-6 text-white font-semibold">
              <span className="flex items-center gap-2">
                <FiHeart className="fill-current" />
                {post.likesCount || post.likes?.length || 0}
              </span>
              <span className="flex items-center gap-2">
                <FiMessageCircle className="fill-current" />
                0
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default PostGrid;
