
import { useLoaderData } from 'react-router-dom';
import Post from '../Post/Post';

const Posts = () => {
    const posts = useLoaderData();
    return (
        <div>
            <h2 className='text-4xl mt-2 mb-4'>Posts: {posts.length} </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                {
                    posts.map(post => <Post key={post.id} post={post}></Post>)
                }
            </div>
        </div>
        
    );
};

export default Posts;