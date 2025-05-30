/* eslint @typescript-eslint/no-var-requires: 0 */
const express = require('express')
const cheerio = require('cheerio')
const path = require('path')
const fs = require('fs')
const axios = require('axios')
// const metaDataObj = require('./src/Constants/metaData.json')
const basepath = 'https://back-end-preprod.nispand.com'
// const basepath = 'https://api-uat.nispand.com'

const PORT = 5500

const app = express()

const options = {
    dotfiles: 'ignore',
    etag: false,
    extensions: ['htm', 'html', 'js', 'css', 'json', 'ico', 'png', 'jpg', 'txt', 'svg', 'woff', 'woff2', 'webp', 'map'],
    index: false,
    maxAge: '0',
    redirect: 'false',
    setHeaders: (res) => {
        res.set('x-timestamp', Date.now())
    },
}

const structuredDataConfig = {
     '/about' :  `
        <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Our Visionaries - Nispand: Wellness Superapp",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/about"
  },
  "description": "Nispand is creation by legendary The Yoga Institute (est. 1918), combining extensive knowledge of ancient yogic practices with modern behavioral science.",
  "url": "https://nispand.com/about",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/about",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog' : `
     <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Blogs - Get deeper Insights",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog"
  },
  "description": "Get deeper insights about Guided meditation, and accessible solution for Balance of Mind, flexible body and physical, spiritual wellbeing.",
  "url": "https://nispand.com/blog",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/contact': `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Contact Us",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/contact"
  },
  "description": "Get in touch with us for any queries related to Nispand and for business related queries",
  "url": "https://nispand.com/contact",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/contact",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/meditation-benefits-for-the-mind-and-body': `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Meditation Benefits for the Mind and Body",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/meditation-benefits-for-the-mind-and-body"
  },
  "description": "Unlock the benefits of meditation for your mind and body. Understand how meditation can alleviate stress, boost emotional health, and enhance self-awareness.",
  "url": "https://nispand.com/blog/meditation-benefits-for-the-mind-and-body",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/meditation-benefits-for-the-mind-and-body",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/8-common-symptoms-of-depression': `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "8 Common Symptoms of Depression",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/8-common-symptoms-of-depression"
  },
  "description": "Recognize the eight common signs of depression for better treatment. There are some common signs which can help you identify the problem in its early stages.",
  "url": "https://nispand.com/blog/8-common-symptoms-of-depression",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/8-common-symptoms-of-depression",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/6-steps-for-calming-anger' : `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "6 Steps For Calming Anger",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/6-steps-for-calming-anger"
  },
  "description": "Discover six effective steps to calm anger and regain control over your emotions. These methods are designed to reduce stress, and promote inner peace.",
  "url": "https://nispand.com/blog/6-steps-for-calming-anger",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/6-steps-for-calming-anger",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/deep-sleep-meditation-techniques-before-sleep': `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Deep Sleep Meditation Techniques Before Sleep",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/deep-sleep-meditation-techniques-before-sleep"
  },
  "description": "Transform your sleep with effective deep sleep meditation techniques. These practices help release tension & create an optimal environment for restful sleep.",
  "url": "https://nispand.com/blog/deep-sleep-meditation-techniques-before-sleep",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/deep-sleep-meditation-techniques-before-sleep",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/how-to-maintain-mental-health-in-the-workplace' : `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "How to Maintain Mental Health in the Workplace",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/how-to-maintain-mental-health-in-the-workplace"
  },
  "description": "Discover practical strategies to manage stress and burn-out, set boundaries at work, enhance emotional resilience, and create a supportive work environment.",
  "url": "https://nispand.com/blog/how-to-maintain-mental-health-in-the-workplace",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/how-to-maintain-mental-health-in-the-workplace",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/discover-5-types-of-pranayamas-and-their-benefits' : `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Discover 5 Types of Pranayamas and their Benefits",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/discover-5-types-of-pranayamas-and-their-benefits"
  },
  "description": "Unlock the transformative power of pranayama with five essential techniques that can enhance your well-being. Learn how to reduce stress & increase mindfulness.",
  "url": "https://nispand.com/blog/discover-5-types-of-pranayamas-and-their-benefits",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/discover-5-types-of-pranayamas-and-their-benefits",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/5-happiness-habits-to-change-your-life' : `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "5 Happiness Habits to change your Life",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/5-happiness-habits-to-change-your-life"
  },
  "description": "Finding happiness doesn’t have to be complicated, but it often requires changing your habits. Explore five essential habits that can transform your life.",
  "url": "https://nispand.com/blog/5-happiness-habits-to-change-your-life",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/5-happiness-habits-to-change-your-life",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/6-relaxation-techniques-for-stress' : `
        <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "6 Relaxation Techniques For Stress",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/6-relaxation-techniques-for-stress"
  },
  "description": "Discover how to manage stress with six powerful relaxation techniques. These methods are designed to enhance emotional well-being, and promote a sense of calm.",
  "url": "https://nispand.com/blog/6-relaxation-techniques-for-stress",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/6-relaxation-techniques-for-stress",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `,
    '/blog/a-simple-guide-to-meditation-for-beginners' : `
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "A Simple Guide To Meditation For Beginners",
  "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
  "category": "Yoga & Meditation",
  "brand": {
    "@type": "Brand",
    "name": "Healthcare",
    "url": "https://nispand.com/blog/a-simple-guide-to-meditation-for-beginners"
  },
  "description": "Begin your meditation journey with this simple guide designed for beginners. And understand the different meditation techniques and their unique benefits.",
  "url": "https://nispand.com/blog/a-simple-guide-to-meditation-for-beginners",
  "offers": {
    "@type": "Offer",
    "url": "https://nispand.com/blog/a-simple-guide-to-meditation-for-beginners",
    "seller": {
      "@type": "Organization",
      "name": "Nispand"
    },
    "priceCurrency": "INR",
    "price": "0",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
    `
}

const h1TagMap = {
  '/terms-condition': 'Terms of Service',
  '/contact': 'Contact us',
  '/business': 'Business',
  '/privacy-policy': 'Privacy Policy',
  '/blog': 'BLOG',
  '/about': 'About us',
  '/blog/meditation-benefits-for-the-mind-and-body': 'Meditation Benefits For The Mind And Body'
  // Add other specific blog posts here if needed
};



//metaDataObj[correctPath] || await getBlogsMeta(correctPath)

const getMetaData = async (path) => {
    let pathName = path.slice(1)
    try {
        const res = await axios.get(
            `${basepath}/v1/seometatags/?pagePath=${pathName ? `/${pathName}` : '/'}`
        )
        let data = res.data.data.meta

        const he = require('he'); // Import the he library

        let headers = {
            title: '',
            links: [],
            metaData: [],
            script: '',
        }

        // Decode HTML entities first
        data = he.decode(data);

        // Now, process the decoded HTML
        data = data.replace(/\\n/g, '').split('\n');
        data.forEach((el) => {
            if (el.includes('<meta') || el.includes('<link')) {
                let obj = {};
                let regExp = /(\S+)="[^"]*/g;
                let regexMatches = el.match(regExp);

                regexMatches?.map((el) => {
                    let partition = el.split('="');
                    obj[partition[0]] = partition[1].replace(/"/g, '');
                });

                if (el.includes('<meta')) headers.metaData.push(obj);
                if (el.includes('<link')) headers.links.push(obj);
            } else if (el.includes('<title')) {
                headers.title = el.replace('<title>', '').replace('</title>', '');
            } else if (el.includes('<script')) {
                headers.script = el;
            }
        });

        return { ...headers, pTag: res.data.data?.pTag }

        // h1Tag: metaDataObj?.[path]?.h1Tag, h2Tags: metaDataObj?.[path?.h2Tags],
        // , aTag: res.data.data?.relatedCourses
    } catch (err) {
        // if (metaDataObj[path]) return metaDataObj[path]
        try {
            const blogPath = path.split('/').pop()//get only last path to fetch blogs detail

            const res = await axios.get(`${basepath}/v2/blogs/${blogPath}`)
            let data = res.data.data.meta
            let headers = {
                title: '',
                links: [],
                metaData: [],
                script: '',
                h1Tag: '',
                pTagBlog: res.data.data.content
            }
            // console.log(res.data.data.title);

            headers.h1Tag = res.data.data.title
            data = data.replace(/\\n/g, '')
            data = data.split('\n')
            data.forEach((el) => {
                if (el.includes('<meta') || el.includes('<link')) {
                    let obj = {}
                    let regExp = /(\S+)="[^"]*/g
                    let regexMatches = el.match(regExp)

                    regexMatches.map(el => {
                        let partition = el.split('="')
                        obj[partition[0]] = partition[1].replace(/"/g, '')
                    })

                    if (el.includes('<meta'))
                        headers.metaData.push(obj)
                    if (el.includes('<link'))
                        headers.links.push(obj)
                }
                else if (el.includes('<title')) {
                    headers.title = el.replace('<title>', '').replace('</title>', '')
                }
                else if (el.includes('<script'))
                    headers.script = el

            })
            return headers
        } catch (err) {
            // console.log(err)
        }
    }
}
const getBogLinks = async () => {
    const { data } = await axios.get(`${basepath}misc/urlsarray`)
    return data.data
}

app.use(express.static('build', options))

app.get('*', async (req, res) => {
    const { path: reqPath } = req
    let correctPath = reqPath
    const indexHtmlPath = path.resolve(__dirname, './build/index.html')
    const indexHtml = fs.readFileSync(indexHtmlPath)
    const $ = cheerio.load(indexHtml)
    if (reqPath.endsWith('/') && !(reqPath.length === 1 && reqPath === '/')) correctPath = reqPath.slice(0, -1)
    const metaData = await getMetaData(correctPath)
    // console.log(metaData);

    let titleTag = null
    let metaArray = []
    let linkArray = []
    // let linkArryBlogs = await getBogLinks()
    let script = ''
    let h1Tag = null
    let h2Tags = []
    let aTags = []
    let courseaTags = []
    let blogATags = []
    let pTag = ''
    let pTagBlog = ''

    if (metaData && metaData.title) titleTag = `<title>${metaData.title}</title>`
    if (metaData && metaData.links) {
        linkArray = metaData.links.map((link) => {
            if (link.rel) return `<link rel=${link.rel || ''} href=${link.href || ''}  />`
        })
    }
    if (metaData && metaData.metaData) {
        metaArray = metaData.metaData.map((meta) => {
            if (meta.name) return `<meta name="${meta.name || ''}" content="${String(meta.content) || ''}" data-react-helmet="true" />`
            if (meta.property) return `<meta property="${meta.property || ''}" content="${String(meta.content) || ''}" data-react-helmet="true" />`
            return null
        })
    }
    if (metaData && metaData.script) script = metaData.script

    if (metaData && metaData.h1Tag) h1Tag = `<h1 class="meta-heading">${metaData.h1Tag}</h1>`
    if (metaData && metaData.h2Tags) {
        h2Tags = metaData.h2Tags.map((string) => `<h2 class="meta-heading">${string}</h2>`)
    }
    if (metaData && metaData.aTags) {
        aTags = metaData.aTags.map((url) => `<a class="meta-heading" href=${url} >${url}</a>`)
        blogATags = linkArryBlogs.map((url) => `<a class="meta-heading" href=${url} >${url}</a>`)
    }
    if (metaData && metaData.pTag) {
        pTag = `<p class="meta-heading">${metaData.pTag}</p>`
    }
    if (metaData && metaData.pTagBlog) {
        pTagBlog = `<div class="meta-heading">${metaData.pTagBlog}</div>`
    }
    if (metaData && metaData.aTag) {//added to test related courses as anchor tags
        courseaTags = metaData.aTag.map((url) => `<a class="internal-link" href=https://theyogainstitute.org/${url} >https://theyogainstitute.org/${url}</a>`)
    }

    if (structuredDataConfig[correctPath]) {
        $('head').append(structuredDataConfig[correctPath]);
    }

    if (h1TagMap[correctPath]) {
  $('body').append(`<h1 class="seo-heading">${h1TagMap[correctPath]}</h1>`);
}

    $('head').append([titleTag, script, ...metaArray, ...linkArray])
    
    $('body').append([h1Tag, ...h2Tags, ...aTags, ...blogATags, pTag, pTagBlog, ...courseaTags])
    res.status(200).send($.html())
})

app.listen(PORT, () => {
    console.log('SERVER Started at port: ' + PORT)
})
