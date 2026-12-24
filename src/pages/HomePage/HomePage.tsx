import { useNavigate } from 'react-router-dom';

import { Hero } from './components/Hero/Hero';
import { Benefits } from './components/Benefits/Benefits';

import styles from './HomePage.module.scss';

export const HomePage = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/locations');
  };

  return (
    <div className={styles.page}>
      <Hero onStart={handleStart} />

      <Benefits />
    </div>
  );
};
