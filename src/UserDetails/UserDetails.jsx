import { useLoaderData, useParams } from "react-router-dom";


const UserDetails = () => {
    const user = useLoaderData();
    const {userId} = useParams();
    console.log(userId);

    const {name, username, email, address, phone, company, website} = user;
    return (
        <div>
            <h2 className="text-4xl my-4 font-bold">Details Of User: {name}</h2>
            <p><strong>Username:</strong> {username}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Address:</strong> {address.street}, {address.city}, {address.zipcode}</p>
            <p><strong>Phone:</strong> {phone}</p>
            <p><strong>Company:</strong> {company.name} — {company.catchPhrase}</p>
            <p><strong>Website:</strong> {website}</p>
        </div>
    );
};

export default UserDetails;