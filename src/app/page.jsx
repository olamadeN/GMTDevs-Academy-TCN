import { CircleArrowRight } from "lucide-react";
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
        <div className={`container ${styles.otherProgDiv}`}>
          <h2>Cultivating Mental, Physical and Spiritual Growth</h2>
          <div className={styles.otherProgCont}>                      
            <div className={styles.otherProgCard}>
              <div className={styles.cardOverlay}></div>
              <img src="/img/fellowship.jpg" alt="banner" />
              <p>Fellowship</p>
            </div>  
            <div className={styles.otherProgCard}>
              <div className={styles.cardOverlay}></div>
              <img src="/img/w2.jpg" alt="banner" />
              <p>W2Media</p>
            </div>  
            <div className={styles.otherProgCard}>
              <div className={styles.cardOverlay}></div>
              <img src="/img/snapshots.jpg" alt="banner" />
              <p>Snapshots</p>
            </div>  
          </div>
          <div className="navBtn">
              Other Programs
          </div>
        </div>
      </section>
      <section className='container'>
        <div className={styles.videoCont}>
          <video className={styles.video} src="/video/vid.mp4" muted controls autoFocus />
        </div>
        
      </section>
      <section className={`${styles.ourEvents} container`}>
        <div className={styles.eventsGrid}>
          <div className={styles.eventGrid1}>
            <p className={styles.subtitle}>calendar </p>
            <h2>Our Events</h2>
          </div>
          <div className={styles.eventGrid2}>
            <p>Prepare and plan to attend the upcoming programs and events at TCN Iganmu. These programs are designed to be impactful and life transforming. Prayerfully plan, participate and be connected.</p>
          </div>
          <div className={styles.eventGrid3}>
            <span>
              View More <CircleArrowRight size={27} />
            </span>
            
          </div>
        </div>
      </section>
      <section className={`${styles.ourBlog} container`}>
        <div className={styles.blogHeader}>
          <p>from our blog</p>
          <h2>Latest News & Stories</h2>
        </div>
        <div className={styles.blogGrid}>
          <div className={styles.blogCard}>
            <div className={styles.blogCardImg}>
              <img src="/img/blog1.jpg" alt="blog" />
            </div>
            
            <div className={styles.blogCardTxt}>
              <p className={styles.cardTitle}>The Righteousness Of God</p>
              <p className={styles.cardDate}>May 20, 2023</p>
              <div className={styles.readMoreBtn}><span className={styles.readMoreSpan}>Read More</span><CircleArrowRight strokeWidth={1} size={25} /></div>
            </div>
          </div>
          <div className={styles.blogCard}>
            <div className={styles.blogCardImg}>
              <img src="/img/blog2.jpg" alt="blog" />
            </div>
            
            <div className={styles.blogCardTxt}>
              <p className={styles.cardTitle}>The Place Of Worship</p>
              <p className={styles.cardDate}>May 20, 2023</p>
              <div className={styles.readMoreBtn}><span className={styles.readMoreSpan}>Read More</span><CircleArrowRight strokeWidth={1} size={25} /></div>
            </div>
          </div>
          <div className={styles.blogCard}>
            <div className={styles.blogCardImg}>
              <img src="/img/blog3.jpg" alt="blog" />
            </div>
            
            <div className={styles.blogCardTxt}>
              <p className={styles.cardTitle}>Sons and not Slaves</p>
              <p className={styles.cardDate}>May 20, 2023</p>
              <div className={styles.readMoreBtn}><span className={styles.readMoreSpan}>Read More</span><CircleArrowRight strokeWidth={1} size={25} /></div>
            </div>
          </div>
        </div>
         <div className="navBtn">
              Other Programs
          </div>
      </section>
      
    </div>
  );
}
