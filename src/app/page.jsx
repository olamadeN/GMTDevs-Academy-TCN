import Navbar from "./(components)/navbar/page"
import styles from './page.module.css'


export default function Home() {
  return (

    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.overlay}></div>
        <div className={styles.headerNav}>
          <Navbar />
        </div>        
        <img className={styles.headerBanner} src="/img/service5.webp" alt="banner" /> 
        <div className={styles.bannerTxt}>
          <h1>Welcome to The Covenant Nation - Iganmu</h1>
          <div className="navBtn">
            More Details
          </div>
        </div>      
      </header>
      <section className={styles.otherProg}>
        <div className={styles.otherProgDiv}>
          <h2>Cultivating Mental, Physical and Spiritual Growth</h2>
          <div className={styles.otherProgCont}>
                      
            <div className={styles.otherProgCard}>
              <div className={styles.overlay}></div>
              <img src="/img/fellowship.jpg" alt="banner" />
              <p>Fellowship</p>
            </div>  
            <div className={styles.otherProgCard}>
              <div className={styles.overlay}></div>
              <img src="/img/w2.jpg" alt="banner" />
              <p>W2Media</p>
            </div>  
            <div className={styles.otherProgCard}>
              <div className={styles.overlay}></div>
              <img src="/img/snapshots.jpg" alt="banner" />
              <p>Snapshots</p>
            </div>  
            
          </div>
          <div className="navBtn">
              Other Programs
            </div>
        </div>
      </section>
      
    </div>
  );
}
