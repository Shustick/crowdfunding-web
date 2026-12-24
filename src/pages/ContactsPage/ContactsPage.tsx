import { ContactInfo } from './components/ContactInfo/ContactInfo';
import { Faq } from './components/Faq/Faq';

import styles from './ContactsPage.module.scss';

export const ContactsPage = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Contacts</h1>

      <ContactInfo />

      <Faq />
    </div>
  );
};
