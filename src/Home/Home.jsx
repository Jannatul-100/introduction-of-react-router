import React from 'react';
import Header from '../Header/Header';
import { Outlet, useLocation, useNavigation } from 'react-router-dom';
import Footer from '../Footer/Footer';

const Home = () => {
    const navigation = useNavigation();
    const location = useLocation();
    console.log(location)

    return (
        <div>
            <Header></Header>
            <h2>This is home component</h2>
            {
                navigation.state === "loading" ? 
                <p>Loading...</p>: 
                <Outlet></Outlet>
            }
            
            <Footer></Footer>
            
        </div>
    );
};

export default Home;