import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          I’m more drawn to how a website works than how it looks. I like understanding the structure, logic, databases, and user authentication, because a site only matters if it works properly and is reliable.
        </p>
        <p>
          I’m eager to learn tools that handle data and keep systems running smoothly. Supabase interests me for managing databases and user accounts, and I’m also curious about cloud computing to see how websites are hosted and stay online reliably.
        </p>
        <p>
          I’ve always wondered how large websites keep multiple pages working together without breaking anything. I’m curious how navigation, layouts, and shared parts stay consistent as the site grows, which is more interesting to me than extra visual effects.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}
