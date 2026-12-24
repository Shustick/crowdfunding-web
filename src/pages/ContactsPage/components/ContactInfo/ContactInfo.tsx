import { MailIcon, PhoneIcon, ClockIcon } from '../../../../assets/icons';

import styles from './ContactInfo.module.scss';

export const ContactInfo = () => {
  return (
    <address className={styles.contacts}>
      <div className={styles.contact}>
        <span className={styles.icon} aria-hidden="true">
          <MailIcon />
        </span>

        <div className={styles.info}>
          <h3 className={styles.label}>Email</h3>

          <a className={styles.value} href="mailto:support@example.com">
            support@example.com
          </a>
        </div>
      </div>

      <div className={styles.contact}>
        <span className={styles.icon} aria-hidden="true">
          <PhoneIcon />
        </span>

        <div className={styles.info}>
          <h3 className={styles.label}>Phone</h3>

          <a className={styles.value} href="tel:+490000000000">
            +49 000 000 0000
          </a>
        </div>
      </div>

      <div className={styles.contact}>
        <span className={styles.icon} aria-hidden="true">
          <ClockIcon />
        </span>

        <div className={styles.info}>
          <h3 className={styles.label}>Working hours</h3>

          <p className={styles.value}>Mon – Fri, 09:00 – 18:00</p>
        </div>
      </div>
    </address>
  );
};
