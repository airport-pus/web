import styles from './phone-mockup.module.css';

type PhoneMockupProps = React.PropsWithChildren<{
  screenSrc?: string;
  alt?: string;
}>;

export default function PhoneMockup({ screenSrc, alt = '', children }: PhoneMockupProps) {
  return (
    <div className={styles.frame} aria-hidden={screenSrc || children ? undefined : true}>
      <div className={styles.screen}>
        {screenSrc && <img src={screenSrc} alt={alt} loading="lazy" />}
        {children}
      </div>
    </div>
  );
}
