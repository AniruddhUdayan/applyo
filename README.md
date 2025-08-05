# MovieExplorer

A fully responsive movie/series explorer web application built with Next.js and OMDb API.

## 🎯 Features

• **Search Functionality** - Search movies and TV series by name  
• **Advanced Filters** - Filter by type (Movie/Series) and year of release  
• **Pagination** - Navigate through search results (10 per page)  
• **Movie Details** - Detailed view with ratings, plot, cast, and awards  
• **Fully Responsive** - Optimized for mobile, tablet, and desktop  
• **Modern UI/UX** - Clean design with smooth transitions and hover effects

## 🛠️ Tech Stack

• **Framework** - Next.js 15.4.5 with App Router  
• **Styling** - Tailwind CSS  
• **Language** - TypeScript  
• **Icons** - Lucide React  
• **API** - OMDb API (https://www.omdbapi.com/)  

## 🚀 Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd applyo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add API Key**
   - Create `.env.local` file in root directory
   - Add your OMDb API key:
     ```
     OMDB_API_KEY=your_omdb_api_key_here
     ```
   - Get your free API key from [OMDb API](https://www.omdbapi.com/apikey.aspx)

4. **Run the application**
   ```bash
   npm run dev
   ```

5. **Open** http://localhost:3000

## 📱 Features Overview

• **Search Bar** - Large, prominent search with real-time results  
• **Filters** - Dropdown filters for content type and release year  
• **Movie Cards** - Interactive cards with poster, title, type, and year  
• **Pagination** - Smart pagination with page numbers and navigation  
• **Modal Details** - Full movie information with ratings from multiple sources  
• **Back Navigation** - Easy return to search results  

## 🎨 Responsive Design

• **Mobile** - Centered layout with touch-friendly buttons  
• **Tablet** - Two-column layouts with balanced spacing  
• **Desktop** - Full three-column layout with enhanced features  

## 🔧 Architecture

• **Components** - Modular component structure for reusability  
• **API Routes** - Secure server-side API handling  
• **Type Safety** - Full TypeScript coverage  
• **Error Handling** - Proper loading and error states  
• **Performance** - Optimized images and efficient re-renders

---

Built with ❤️ using Next.js and OMDb API