import puppeteer from 'puppeteer';

export interface ScrapedData {
  title: string;
  metaDescription: string;
  h1Tags: string[];
  h2Tags: string[];
  content: string;
  images: string[];
  links: string[];
}

export async function scrapeWebsite(url: string): Promise<ScrapedData> {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: 'networkidle2' });

  const data = await page.evaluate(() => {
    const title = document.title || '';
    const metaDescription = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
    const h1Tags = Array.from(document.querySelectorAll('h1')).map(el => el.textContent || '');
    const h2Tags = Array.from(document.querySelectorAll('h2')).map(el => el.textContent || '');
    const content = document.body.innerText || '';
    const images = Array.from(document.querySelectorAll('img')).map(img => img.src);
    const links = Array.from(document.querySelectorAll('a')).map(a => a.href);

    return { title, metaDescription, h1Tags, h2Tags, content, images, links };
  });

  await browser.close();

  return data;
}
