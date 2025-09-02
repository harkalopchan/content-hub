# Content Hub - Your Modern Blog & CMS

Hey there! Welcome to Content Hub - a beautiful, powerful blog and content management system that makes creating and managing content a breeze. Built with Next.js 15, it's fast, flexible, and packed with features that content creators love.

## Features

### What Makes It Awesome
- **Write Like a Pro**: Create beautiful content with MDX - it's like Markdown but with superpowers
- **Stay Organized**: Keep your content tidy with categories and tags that actually make sense
- **Find Anything**: Lightning-fast search that actually finds what you're looking for
- **Looks Great Everywhere**: Whether you're on a phone, tablet, or desktop, it just works
- **Blazing Fast**: Built with Next.js 15, so your readers never wait for pages to load
- **Images That Just Work**: Upload images and they automatically get optimized - no fuss

### Content That Shines
- **Rich & Beautiful**: Code blocks, tables, lists - everything looks amazing
- **Table of Contents**: Long articles? No problem! Automatic navigation
- **Smart Recommendations**: "You might also like..." that actually makes sense
- **Tag Everything**: Tag your content however you want - we're flexible
- **Reading Time**: Let your readers know how long it'll take to read

### The Technical Good Stuff
- **Search That Works**: Fast, smart search that actually finds stuff
- **SEO-Friendly**: Automatic sitemaps so Google can find your content
- **RSS Feed**: Let people subscribe to your content the old-school way
- **SEO Optimized**: Meta tags, Open Graph - all the SEO stuff you need
- **Handles Errors Gracefully**: When things go wrong, it doesn't crash

## What's Under the Hood

Here's what we used to build this awesome platform:

- **Next.js 15**: The latest and greatest React framework
- **TypeScript**: Because we like our code to be predictable
- **Tailwind CSS**: Making things look good without the headache
- **MDX**: Markdown with superpowers (React components!)
- **Custom Search**: Built from scratch to work exactly how we want
- **Next.js Images**: Images that load fast and look great
- **Jest & Testing Library**: Making sure everything works
- **NextAuth.js**: Authentication when you need it (optional)
- **Prisma**: Database stuff (also optional)
- **npm**: Because it just works

## Getting Started

### What You'll Need
- **Node.js 18.17+**: The newer, the better
- **npm, yarn, or pnpm**: Pick your poison (we use npm)
- **Git**: For version control (you probably have this already)

### Let's Get This Party Started!

1. **Grab the code**
   ```bash
   git clone https://github.com/harkalopchan/content-hub.git
   cd content-hub
   ```

2. **Install the goodies**
   ```bash
   npm install
   ```

3. **Fire it up**
   ```bash
   npm run dev
   ```

4. **Check it out**
   Open your browser and go to [http://localhost:3000](http://localhost:3000)

That's it! You should see your new blog running. Pretty cool, right?

### Handy Commands

Here are the commands you'll use most often:

```bash
# Development (the fun stuff)
npm run dev          # Start the development server
npm run build        # Build for production (when you're ready to go live)
npm run start        # Start the production server
npm run lint         # Check if your code follows the rules

# Testing (making sure stuff works)
npm run test         # Run all the tests
npm run test:watch   # Run tests and watch for changes
npm run test:coverage # Run tests and see how much code is covered

# Type checking (TypeScript stuff)
npm run type-check   # Make sure your TypeScript is happy
```

Don't worry if you don't use all of these right away - you'll pick them up as you go!

## Making It Yours

### Environment Variables (Optional)

Want to add some advanced features? Create a `.env.local` file:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Authentication (optional - for when you want user accounts)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret

# Database (optional - for when you want to store data)
DATABASE_URL="postgresql://username:password@localhost:5432/content_hub"

# External Services (optional)
# Add your API keys for external services here
```

### Customize Your Site

Want to make it look like your own? Update `src/lib/config.ts`:

```typescript
export const siteConfig = {
  title: "Your Awesome Blog",           // Your site's name
  description: "Where awesome happens", // What your site is about
  url: "https://yoursite.com",         // Your website URL
  author: "Your Name",                  // Who you are
  locales: [
    { code: "en", name: "English", flag: "🇺🇸", default: true },
    // Add more languages if you want to go global
  ],
  defaultLocale: "en",
}
```

This is where the magic happens - make it yours!

## Creating Awesome Content

### Writing Blog Posts

Ready to share your thoughts with the world? Create new blog posts in `src/content/blog/` with the `.mdx` extension:

```mdx
---
title: "Your Amazing Blog Post"
excerpt: "A brief description that makes people want to read more"
publishedAt: "2024-01-25"
updatedAt: "2024-01-25"
author:
  name: "Your Name"
  email: "you@example.com"
  image: "https://images.unsplash.com/photo-xxx?w=150&h=150&fit=crop&crop=face"
category: "your-category"
tags: ["awesome", "blogging", "content"]
featuredImage: "https://images.unsplash.com/photo-xxx?w=800&h=400&fit=crop"
locale: "en"
seo:
  title: "SEO Title for Google"
  description: "SEO Description for search results"
  keywords: ["keyword1", "keyword2"]
---

# Your Amazing Blog Post

Write your content here using **Markdown** and all the cool MDX features.

## Show Off Your Code

```javascript
function makeAwesome() {
  console.log("This is going to be amazing!");
}
```

## Lists and Tables (Because Why Not?)

- Awesome feature 1
- Awesome feature 2
- Awesome feature 3

| What | How Awesome |
|------|-------------|
| Feature 1 | Very |
| Feature 2 | Super |
| Feature 3 | Mega |

## The Sky's the Limit

You can use custom React components in your MDX content. Pretty cool, right?
```

### Organizing with Categories

Want to keep things organized? Create categories in `src/content/categories/`:

```mdx
---
name: "Your Category"
description: "What this category is all about"
locale: "en"
---
```

### What You Can Do

- **Write in Markdown**: All the familiar syntax you love
- **Highlight Code**: Your code will look amazing
- **Add Images**: They'll be optimized automatically
- **Create Tables**: Data never looked so good
- **Link Everything**: Internal and external links work perfectly
- **Automatic Magic**: Reading time, dates, and metadata are handled for you

## Finding Stuff (Search)

Ever written something and then couldn't find it later? We've got you covered with a search system that actually works:

### What Makes It Awesome
- **Lightning Fast**: Search results appear instantly
- **Smart Results**: It knows what you're looking for (title > excerpt > tags > category)
- **Multi-word Magic**: Type "react tutorial" and it finds exactly that
- **Works Everywhere**: Phone, tablet, desktop - it just works
- **Live Updates**: Results update as you type (no need to press enter!)

### How to Use It
1. **Header Search**: Just type in the search bar at the top
2. **Search Page**: Go to `/search` for the full search experience
3. **URL Search**: Add `?q=your search` to any URL

### The Tech Stuff
```bash
GET /api/search?q=query&locale=en&limit=10
```

### Try These Searches
- `nodejs` - Find all the Node.js goodness
- `react tutorial` - Learn React the easy way
- `css styling` - Make things look pretty
- `javascript async` - Handle async like a pro

The search is so good, you'll wonder how you lived without it!

## Going Global (Internationalization)

Want to share your content with the world? We've got you covered with multi-language support:

### Languages We Support
- **English (en)**: The default (because English is awesome)
- **English US (en-us)**: For our American friends
- **Korean (ko)**: 안녕하세요! (Hello!)
- **More Languages**: Easy to add whatever you need

### How It All Works
- **URL Magic**: `/en/blog`, `/ko/blog` - each language gets its own space
- **Smart Content**: Only shows content in the language you want
- **Fallback Magic**: If something isn't translated, it shows the default
- **SEO Friendly**: Search engines know what language everything is in

### Adding New Languages
Want to add Spanish, French, or Klingon? (Okay, maybe not Klingon)
1. Update `src/lib/config.ts` with your new language
2. Create content in `src/content/` for that language
3. Add it to the navigation

The world is your oyster!

## Making Sure Everything Works (Testing)

Nobody likes bugs, right? That's why we test everything to make sure it works perfectly:

### Running Tests

```bash
# Run all tests (the big test party)
npm test

# Run tests and watch for changes (like a hawk)
npm run test:watch

# Run tests and see how much code is covered (coverage report)
npm run test:coverage

# Run a specific test file (when you're focused)
npm test -- components.test.tsx
```

### What We Test

- **Content Stuff**: Making sure your MDX content looks perfect
- **Components**: Ensuring all the React components work as expected
- **APIs**: Testing that all the backend stuff works
- **UI/UX**: Making sure everything looks good on all devices

### Writing Your Own Tests

Want to add tests? Here's how:

```typescript
// Example: Testing a blog card component
import { render, screen } from '@testing-library/react'
import { BlogCard } from '@/components/BlogCard'

describe('BlogCard', () => {
  it('renders blog post title', () => {
    const post = {
      title: 'My Awesome Post',
      excerpt: 'This is going to be amazing',
      // ... other props
    }
    
    render(<BlogCard post={post} />)
    expect(screen.getByText('My Awesome Post')).toBeInTheDocument()
  })
})
```

Testing might sound boring, but it's like having a safety net - you'll be glad it's there!

## Talking to Your App (API Endpoints)

Want to build something cool that talks to your blog? Here are all the APIs you can use:

### Search API
```bash
GET /api/search?q=query&locale=en&limit=10
```
Find content with smart ranking (title > excerpt > tags > category).

### Sitemap
```bash
GET /sitemap.xml
```
Tell Google where all your content is (SEO magic).

### RSS Feed
```bash
GET /api/rss
```
Let people subscribe to your content the old-school way.

### Health Check
```bash
GET /api/health
```
Check if your app is feeling good.

### Using the APIs

Want to use these in your own code? Here's how:

```javascript
// Search for awesome content
const searchResults = await fetch('/api/search?q=nodejs&limit=5')
const data = await searchResults.json()
console.log('Found:', data.posts)

// Get your RSS feed
const rssFeed = await fetch('/api/rss')
const rssContent = await rssFeed.text()
console.log('RSS:', rssContent)
```

These APIs are like having superpowers for your blog!

## Going Live (Deployment)

Ready to share your awesome blog with the world? Let's get it online!

### Vercel (Our Favorite)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready to go live!"
   git push origin main
   ```

2. **Connect to Vercel**
   - Head over to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Let Vercel do its magic

3. **Set Environment Variables**
   - Add any environment variables you need
   - Every time you push code, it automatically deploys

### Other Places You Can Deploy

- **Netlify**: Great for static sites
- **AWS Amplify**: If you're into AWS
- **Docker**: For the container fans
- **Self-hosted**: If you have your own server

### Getting Ready for Production

```bash
# Build your app for the real world
npm run build

# Start the production server
npm run start
```

### Environment Variables for the Real World

```env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXTAUTH_URL=https://yoursite.com
NEXTAUTH_SECRET=your-super-secret-key
```

Once you deploy, you'll have a real website that people can visit! How cool is that?

## Understanding Your App

### The Big Ideas

1. **MDX**: It's like Markdown but with React superpowers
2. **Edge Runtime**: Search that's so fast it feels like magic
3. **Static Generation**: Pages that load instantly because they're pre-built
4. **Component System**: Reusable pieces that make everything look consistent

### How Everything Fits Together

```
content-hub/
├── src/
│   ├── app/                    # All your pages live here
│   │   ├── api/               # Backend stuff (APIs)
│   │   ├── blog/              # Your blog posts
│   │   ├── categories/        # Your content categories
│   │   ├── search/            # The search page
│   │   ├── about/             # About you/your site
│   │   ├── contact/           # Contact information
│   │   ├── privacy/           # Privacy policy
│   │   ├── terms/             # Terms of service
│   │   └── sitemap.xml/       # SEO magic
│   ├── components/            # Reusable UI pieces
│   │   ├── BlogCard.tsx       # How blog posts look
│   │   ├── CategoryCard.tsx   # How categories look
│   │   ├── Header.tsx         # The top navigation
│   │   ├── Footer.tsx         # The bottom of your site
│   │   ├── SearchBar.tsx      # The search functionality
│   │   └── MDXContent.tsx     # How your content gets rendered
│   ├── content/               # Your actual content
│   │   ├── blog/              # Your blog posts (MDX files)
│   │   └── categories/        # Your categories (MDX files)
│   ├── lib/                   # Helper functions
│   │   ├── mdx.ts            # Content processing magic
│   │   ├── config.ts         # Site settings
│   │   └── cms.ts            # Content management
│   ├── types/                 # TypeScript definitions
│   └── __tests__/            # Tests to make sure everything works
├── public/                    # Images, fonts, etc.
├── mdx-components.tsx         # Custom styling for your content
├── next.config.js            # Next.js settings
├── tailwind.config.ts        # Tailwind CSS settings
└── package.json              # Dependencies and scripts
```

### The Architecture (In Plain English)

- **Pages**: The actual pages people visit
- **Components**: Reusable pieces that make everything look good
- **Content**: Your blog posts and categories
- **Utilities**: Helper functions that do the heavy lifting
- **Styling**: Making everything look beautiful

Think of it like building with LEGO blocks - each piece has a purpose and they all work together!

## Join the Fun (Contributing)

Want to make this project even better? We'd love your help! Here's how to get involved:

### Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/harkalopchan/content-hub.git
   cd content-hub
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-awesome-feature
   ```

3. **Make your changes**
   - Follow the existing code style (we like consistency)
   - Add tests for new functionality (safety first!)
   - Update documentation (help others understand your work)

4. **Test your changes**
   ```bash
   npm run test
   npm run lint
   npm run type-check
   ```

5. **Submit a pull request**
   - Tell us what you changed and why
   - Include any relevant issue numbers
   - Make sure all tests pass

### How to Contribute

- **Code Style**: Follow the existing patterns and use Prettier
- **Documentation**: Update the README and add helpful comments
- **Testing**: Add tests for new features and bug fixes
- **TypeScript**: Use proper types (avoid `any` like the plague)
- **Responsive**: Make sure your changes work on all devices

### What You Can Help With

- **Bug Fixes**: Find and fix issues (everyone loves bug fixes!)
- **New Features**: Add cool new functionality
- **Documentation**: Make the guides better and clearer
- **UI/UX**: Make things look and feel better
- **Performance**: Make everything faster and smoother

Every contribution, no matter how small, makes this project better!

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details. Basically, you can use it, modify it, and share it freely!

## Need Help? (Support & Troubleshooting)

### Common Problems & Solutions

#### **Images Not Showing Up**
- Check if the image URLs actually work
- Make sure Next.js Image is configured properly
- Verify your image optimization settings

#### **Search Isn't Working**
- Check if your content files are formatted correctly
- Make sure the search API is responding
- Verify your MDX parsing is working

#### **Build Errors (The Scary Stuff)**
- Run `npm run type-check` to find TypeScript issues
- Make sure all dependencies are installed
- Check if you're missing any environment variables

#### **Styling Looks Weird**
- Verify Tailwind CSS is set up correctly
- Check for CSS conflicts
- Make sure responsive design is working

### Where to Get Help

- **Found a Bug?**: Create an issue and tell us exactly what happened
- **Have an Idea?**: Suggest new features - we love good ideas!
- **Need Documentation?**: Check this README and the code comments
- **Want Examples?**: Look at the test files for implementation examples
- **Just Want to Chat?**: Use GitHub Discussions for questions

### Awesome Resources

- [Next.js Documentation](https://nextjs.org/docs) - Everything Next.js
- [Tailwind CSS Guide](https://tailwindcss.com/docs) - Make things look good
- [MDX Documentation](https://mdxjs.com) - Content with superpowers
- [TypeScript Handbook](https://www.typescriptlang.org/docs) - Type safety made easy

---

## The Awesome Team

Built with ❤️ using these amazing technologies:
- **Next.js 15** - The React framework that makes everything fast
- **TypeScript** - Because we like our code to be predictable
- **Tailwind CSS** - Making things look beautiful without the headache
- **MDX** - Content authoring with React superpowers
- **Jest** - Testing framework that keeps everything working

---

## Ready to Build Something Amazing?

You've got everything you need to create an awesome blog or content site. Go forth and create something amazing! 

**Happy coding!**
