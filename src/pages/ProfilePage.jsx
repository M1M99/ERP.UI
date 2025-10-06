import axios from "axios";
import { useEffect, useState } from "react";
import Loader from '../helpers/Spinner'

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:8000/api/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(res => {
      setUser(res.data);
    }).catch(err => {
      console.error(err);
    });
  }, []);

  if (!user) return <Loader style={{ position: 'relative', height: '300px' }} />;

  return (
    <div>
      <h1>Profile</h1>
      <img width={170} height={170} style={{ borderRadius: 50 }} src={user && user.profile_image_url} />
      <p>{user.full_name}</p>
    </div>
  )
}

export default Profile
