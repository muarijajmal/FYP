import React, { useState } from "react";
import axios from "axios";
import {
  BookOpen,
  Calendar,
  User,
  Tag,
  ChevronLeft,
  Search,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  House,
  MessageCircle,
  Clock,
  Briefcase,
  ShoppingBag,
  Brain,
} from "lucide-react";
import "./Blog.css";
import { backend_Url } from "../../../Config";

const MOCK_BLOGS = [
  {
    id: 1,
    title: "Mastering the Art of Silver Polishing",
    category: "Cleaning",
    author: "Elara Vance",
    date: "2024-05-10",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    summary:
      "Elite households demand a mirror finish on all silverware. Discover our signature three-step polishing technique.",
    content: `Elite households often possess heirloom silver that requires more than just a quick wipe. The 'EliteHome' standard involves a meticulous three-step process that ensures a lasting, mirror-like finish without damaging the delicate metal.

### 1. Preparation
Never use abrasive sponges. Instead, gather high-quality micro-cotton cloths and pH-neutral silver foam. Ensure your workspace is clean and free of dust particles that could cause micro-scratches.

### 2. The Application
Apply the foam in small, circular motions. The oxidation will begin to lift as a dark grey residue. Change your cloth frequency – once a section of the cloth is grey, it becomes abrasive itself.

### 3. The Final Buff
Rinse the item in lukewarm water and dry immediately with a fresh, bone-dry cloth. Use a separate polishing mitt for the final high-shine buff. This creates a protective barrier against future oxidation.`,
    tags: ["Maintenance", "Luxury", "Silver"],
  },
  {
    id: 2,
    title: "The Science of Safe Fumigation",
    category: "Fumigation",
    author: "Dr. Marcus Thorne",
    date: "2024-05-12",
    image:
      "https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&q=80&w=800",
    summary:
      "Safety first. How we protect delicate antique fabrics during deep pest-control treatments.",
    content: `When dealing with high-end properties, the primary concern during fumigation is not just the pests, but the preservation of delicate environments, artwork, and upholstery. Our approach integrates traditional chemical efficacy with modern safety containment.

### Deep Cleaning vs Fumigation
It is essential to distinguish between standard deep cleaning and clinical fumigation. One removes grime; the other eliminates biological threats.

### Fabric Safety
Antique rugs and silk wallpapers require specific atmospheric controls before gas-based treatments can begin. We use non-staining aerosols and heat-based systems.`,
    tags: ["Safety", "Pest Control", "Property"],
  },
  {
    id: 3,
    title: "Marble Care: The PH-Neutral Secret",
    category: "Cleaning",
    author: "Julian Chen",
    date: "2024-05-15",
    image:
      "https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&q=80&w=800",
    summary:
      "One acidic spill can ruin a Carrara marble countertop. Learn the chemistry of stone protection.",
    content:
      "Marble is porous and chemically reactive. A single lemon slice left on a counter for ten minutes can cause irreversible etching. We train our staff in the 'Zero-Acid' protocol, ensuring only stone-safe alkaline solutions ever touch the surface.",
    tags: ["Kitchen", "Marble", "Stone"],
  },
  {
    id: 4,
    title: "Invisible Service: The Art of Discretion",
    category: "Cleaning",
    author: "Sarah Sterling",
    date: "2024-05-18",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800",
    summary:
      "Being present but unseen. The psychological standard of working in high-net-worth households.",
    content:
      "The hallmark of a true professional is the ability to maintain a household without intruding on the lives of those living within it. This module explores timing, spatial awareness, and the 'silent workflow'.",
    tags: ["Professionalism", "Ethics"],
  },
  {
    id: 5,
    title: "Seasonal Fumigation: Preventing Infestations",
    category: "Fumigation",
    author: "Robert Miller",
    date: "2024-05-20",
    image:
      "https://images.unsplash.com/photo-1581093191187-858844e4f15d?auto=format&fit=crop&q=80&w=800",
    summary:
      "Early detection methods for the elite household during spring and autumn transitions.",
    content:
      "Pests follow seasons. By understanding the migration patterns of common household invaders, we can implement preventative barriers that render full-scale chemical fumigation unnecessary.",
    tags: ["Prevention", "Outdoors"],
  },
  {
    id: 6,
    title: "Crystal Chandelier Maintenance",
    category: "Cleaning",
    author: "Elara Vance",
    date: "2024-05-22",
    image:
      "https://images.unsplash.com/photo-1542728928-1413ee09973d?auto=format&fit=crop&q=80&w=800",
    summary:
      "A step-by-step guide to cleaning complex lighting fixtures without disassembly.",
    content:
      "Cleaning a chandelier is an endurance task. Using our 'Mist-and-Drip' technique, you can restore brilliance to thousands of crystals without the risk of individual handling.",
    tags: ["Lighting", "Detailed"],
  },
  {
    id: 7,
    title: "Eco-Friendly Deep Cleaning",
    category: "Cleaning",
    author: "Julian Chen",
    date: "2024-05-25",
    image:
      "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80&w=800",
    summary:
      "High performance doesn't have to mean harsh chemicals. The new era of green luxury.",
    content:
      "Our clients increasingly demand sustainable practices. We've developed a suite of cleaners using plant-based surfactants that match the microbial kill-rates of industrial bleach.",
    tags: ["Green", "Sustainability"],
  },
  {
    id: 8,
    title: "Bio-Safe Pest Management",
    category: "Fumigation",
    author: "Dr. Marcus Thorne",
    date: "2024-05-28",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    summary:
      "Protecting pets and children while maintaining a pest-free environment.",
    content:
      "Bio-safety is the intersection of pest control and human health. This article covers heat-treatments and pheromone trapping systems used in our most sensitive properties.",
    tags: ["Family", "Bio"],
  },
  {
    id: 9,
    title: "Navigating High-Stakes Career Transitions",
    category: "Careers",
    author: "Helena Blackwood",
    date: "2024-06-01",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800",
    summary:
      "Moving from hospitality to private estate management requires a strategic mindset.",
    content: `Stepping into the world of private estate management is a significant leap from traditional hospitality roles. It requires a blend of logistical mastery and emotional intelligence.

### The Management Mindset
In a hotel, you manage rooms. In an estate, you manage a legacy. Shift your focus from transactional service to relationship-based stewardship.

### Networking in the Elite Circle
Discretion is your best marketing tool. Build a reputation for reliability, and the most prestigious roles will find you through word-of-mouth rather than job boards.`,
    tags: ["Management", "Growth", "Elite"],
  },
  {
    id: 10,
    title: "The Ultimate Guide to pH-Neutral Cleaners",
    category: "Products",
    author: "Julian Chen",
    date: "2024-06-03",
    image:
      "https://images.unsplash.com/photo-1558444458-5cd7588a00c2?auto=format&fit=crop&q=80&w=800",
    summary: "Our top 5 tested products for limestone and composite surfaces.",
    content:
      "Not all 'neutral' cleaners are created equal. We've lab-tested 50 commercial products to find the ones that truly leave zero residue on high-gloss composite surfaces.",
    tags: ["Review", "Equipment", "Supplies"],
  },
  {
    id: 11,
    title: "Developing Emotional Resilience in Service",
    category: "Self Improvement",
    author: "Sarah Sterling",
    date: "2024-06-05",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    summary:
      "Maintaining elite standards under pressure requires mental fortitude.",
    content:
      "Working in high-stress environments demands a high level of self-regulation. Learn techniques for staying grounded when expectations are at their peak.",
    tags: ["Mental Health", "Wellness", "Soft Skills"],
  },
  {
    id: 12,
    title: "Eco-Friendly Pest Deterrents for 2024",
    category: "Products",
    author: "Robert Miller",
    date: "2024-06-08",
    image:
      "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800",
    summary:
      "The latest organic compounds that keep insects away without toxic fumes.",
    content:
      "Nanotechnology is changing pest control. Discover the new silica-based barriers that physically prevent insect entry without any chemical reactivity.",
    tags: ["Eco", "Innovation", "Safety"],
  },
];

const BlogModule = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = MOCK_BLOGS.filter((blog) => {
    const matchesCategory =
      selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getRelatedBlogs = (blog) => {
    return MOCK_BLOGS.filter(
      (b) => b.category === blog.category && b.id !== blog.id,
    ).slice(0, 3);
  };

  const syncBlogRead = async (blogId) => {
    try {
      console.log(`[Axios] Logging read for blog ${blogId}`);
      await axios.get(
        `${backend_Url}/api/blog/all`,
        {
          blogId,
          action: "read_full",
          timestamp: new Date().toISOString(),
        },
        {
          headers: { "Content-Type": "application/json" },
        },
      );
    } catch (err) {
      console.warn("Blog tracking notification (Demo Mode):", err.message);
    }
  };

  const handleReadMore = (blog) => {
    setSelectedBlog(blog);
    syncBlogRead(blog.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderListing = () => (
    <div className="blog-listing">
      <header className="blog-hero">
        <div className="container">
          <div className="hero-badge">Elite Academy Knowledge</div>
          <h1>The Knowledge Hub</h1>
          <p>
            Expert insights, technical protocols, and professional guidance for
            the modern household expert.
          </p>

          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search techniques, chemicals, or protocols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="filter-wrapper">
        <div className="container filter-container">
          <div className="category-filters">
            {[
              "All",
              "Cleaning",
              "Fumigation",
              "Careers",
              "Products",
              "Self Improvement",
            ].map((cat) => (
              <button
                key={cat}
                className={selectedCategory === cat ? "active" : ""}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === "All" && <House size={16} />}
                {cat === "Cleaning" && <Sparkles size={16} />}
                {cat === "Fumigation" && <ShieldCheck size={16} />}
                {cat === "Careers" && <Briefcase size={16} />}
                {cat === "Products" && <ShoppingBag size={16} />}
                {cat === "Self Improvement" && <Brain size={16} />}
                {cat}
              </button>
            ))}
          </div>
          <div className="search-stats">
            {filteredBlogs.length} Articles Found
          </div>
        </div>
      </div>

      <main className="container blog-grid">
        {filteredBlogs.map((blog) => (
          <article
            key={blog.id}
            className="blog-card"
            onClick={() => handleReadMore(blog)}
          >
            <div className="card-media">
              <img
                src={blog.image}
                alt={blog.title}
                referrerPolicy="no-referrer"
              />
              <div className="card-overlay">
                <span className="read-action">
                  Read Full Protocol <ArrowRight size={16} />
                </span>
              </div>
              <span className="cat-chip">{blog.category}</span>
            </div>
            <div className="card-details">
              <div className="card-meta">
                <span>
                  <User size={14} /> {blog.author}
                </span>
                <span>
                  <Clock size={14} /> 5 min read
                </span>
              </div>
              <h3>{blog.title}</h3>
              <p>{blog.summary}</p>
              <div className="card-tags">
                {blog.tags.map((t) => (
                  <span key={t}>#{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </main>
    </div>
  );

  const renderDetail = () => {
    const related = getRelatedBlogs(selectedBlog);
    return (
      <div className="blog-detail-overlay">
        <div
          className="detail-hero"
          style={{
            backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.7)), url(${selectedBlog.image})`,
          }}
        >
          <div className="container">
            <button className="btn-back" onClick={() => setSelectedBlog(null)}>
              <ChevronLeft size={20} /> Back to Hub
            </button>
            <div className="detail-title-block">
              <span className="breadcrumb">
                {selectedBlog.category} / Technical Guidance
              </span>
              <h1>{selectedBlog.title}</h1>
              <div className="author-strip">
                <div className="auth-avatar">
                  {selectedBlog.author.charAt(0)}
                </div>
                <div className="auth-text">
                  <p className="name">{selectedBlog.author}</p>
                  <p className="role">EliteHome Specialist</p>
                </div>
                <div className="date-box">
                  <Calendar size={16} /> {selectedBlog.date}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-layout container">
          <article className="main-content">
            <div
              className="article-body"
              dangerouslySetInnerHTML={{
                __html: selectedBlog.content
                  .replace(/\n\n/g, "<br/><br/>")
                  .replace(
                    /### (.*)/g,
                    '<h3 className="section-title">$1</h3>',
                  ),
              }}
            />

            <div className="article-share">
              <span>Share Protocol:</span>
              <div className="share-icons">
                <MessageCircle size={20} />
                <BookOpen size={20} />
              </div>
            </div>
          </article>

          <aside className="related-section">
            <h3>Relevant Protocols</h3>
            <div className="related-cards">
              {related.map((rel) => (
                <div
                  key={rel.id}
                  className="rel-card"
                  onClick={() => handleReadMore(rel)}
                >
                  <img src={rel.image} alt={rel.title} />
                  <div className="rel-info">
                    <h4>{rel.title}</h4>
                    <span className="cat">{rel.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    );
  };

  return (
    <div className="elite-blog-module">
      {selectedBlog ? renderDetail() : renderListing()}
    </div>
  );
};

export { BlogModule };
