import { Link, useNavigate } from "react-router-dom";


const Post = ({post}) => {
    const {id, title} = post;

    const navigate = useNavigate();

        const userStyle = {
        border: '2px solid yellow',
        padding: '20px',
        borderRadius: '10px'
        }

        const handleShowDetail = () =>{
            navigate(`/post/${id}`);
        }

    return (
        <div style={userStyle}>
            <h2><strong>Post of Id:</strong> {id}</h2>
            <p><strong>Title: </strong> {title}</p>
            <Link to={`/post/${id}`}>Post Detail</Link>
            <Link to={`/post/${id}`}><button>Show Detail</button></Link>
            <button onClick={handleShowDetail}>Click to show details</button>
        </div>
    );
};

export default Post;