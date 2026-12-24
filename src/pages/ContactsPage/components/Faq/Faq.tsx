import { ArrowIcon } from '../../../../assets/icons';

import styles from './Faq.module.scss';

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'How do I reserve a plot?',
    answer: 'Go to the Invest page, choose an available plot and click Reserve.',
  },
  {
    id: 2,
    question: 'How do I add funds to my wallet?',
    answer: 'Open your Wallet, click Add funds and enter the amount you want to add.',
  },
  {
    id: 3,
    question: 'Can I cancel my reservation?',
    answer: 'Yes, you can cancel your reservation before completing the payment.',
  },
  {
    id: 4,
    question: 'How can I contact a farmer?',
    answer: 'Contact our support team and specify the plot you are interested in.',
  },
];

export const Faq = () => {
  return (
    <section className={styles.faq}>
      <h2 className={styles.title}>Frequently asked questions</h2>

      <div className={styles.list}>
        {FAQ_ITEMS.map(({ id, question, answer }) => (
          <details key={id} name="contacts-faq" className={styles.item}>
            <summary className={styles.question}>
              {question}

              <span className={styles.arrow} aria-hidden="true">
                <ArrowIcon />
              </span>
            </summary>

            <p className={styles.answer}>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};
