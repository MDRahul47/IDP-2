import React, { useEffect, useState } from 'react';
import Page from '../../Page/Page';
import Card from '../Card/Card';
import './Services.css';
const Services = () => {
    const [user , setUser] = useState([]);
    useEffect (()=>{
        fetch('FakeData.json')
        .then(res=>res.json())
        .then(data=>setUser(data));
    },[]);


    const [showparPage, setshowparPage]=useState(10);

    const [pagination, setPagination]= useState({
        start: 0 ,
        end: showparPage,
    });


    const onPaginationChange = (start,end)=>{
        setPagination({start:start,end:end})
    }

    const handleclick = (users)=>{
        setUser([...user,users]);
    }

    return (
        <div className='grid-cols-5 m-20'>
            <div className='grid lg:grid-cols-5 gap-y-6 gap-4 md:grid-cols-3 sm:grid-cols-1'>
                {
                    user.slice(pagination.start, pagination.end).map(users=><Card
                    
                    users={users}
                    key={users.id}
                    handleclick={handleclick}
                    
                    ></Card>)
                }
            </div>
            <Page showparPage={showparPage} onPaginationChange={onPaginationChange} total={user.length}></Page>
        </div>
    );
};

export default Services;