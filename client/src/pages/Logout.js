import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import LoadingSpinner from './utils/LoadingCom';
import { API_BASE_URL } from '../config';

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await axios.post(
          `${API_BASE_URL}/api/auth/signout`,
          {},
          { withCredentials: true }
        );
        toast.success('Signed out successfully', {
          duration: 3000,
          position: 'top-center',
        });
      } catch (error) {
        console.error('Sign Out failed:', error);
        toast.error('Failed to sign out cleanly', {
          duration: 3000,
          position: 'top-center',
        });
      } finally {
        navigate('/signin', { replace: true });
      }
    };

    performLogout();
  }, [navigate]);

  return <LoadingSpinner />;
}

export default Logout;
