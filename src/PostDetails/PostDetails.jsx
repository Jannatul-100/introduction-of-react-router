import { useLoaderData, useNavigate, useParams } from "react-router-dom";


const PostDetails = () => {
    const post = useLoaderData();
    const navigate = useNavigate();

    const {postId} = useParams();
    console.log(postId)
    
    const {id, userId, title, body} = post;

    const handleGoBack = () =>{
        navigate(-1);
    }
    return (
        <div>
            <h2 className="text-4xl font-bold mt-2">User Post Detail: {id}</h2>
            <p><strong>UserId: </strong>{userId}</p>
            <p><strong>Title:</strong> {title}</p>
            <p><strong>Post:</strong> {body}</p>
            <button onClick={handleGoBack}>Go Back</button>
        </div>
    );
};

export default PostDetails;